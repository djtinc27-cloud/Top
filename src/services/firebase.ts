import { initializeApp, type FirebaseApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  sendEmailVerification,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  type Auth,
  type User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDocFromServer,
  getDocs,
  getFirestore,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  type Firestore,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import {
  BLUEPRINT_LIMITS,
  isAllowedAdminEmail,
  sanitizePlainText,
  sanitizeSingleLine,
} from '@/src/security/validation';
import type { AdmissionApplication, NewsArticle, NewsCategory } from '@/src/types';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

let app: FirebaseApp | null = null;
let authInstance: Auth | null = null;
let dbInstance: Firestore | null = null;

function initFirebase() {
  if (!app) {
    app = initializeApp(firebaseConfig);
    dbInstance = getFirestore(app, firebaseConfig.firestoreDatabaseId);
    authInstance = getAuth(app);
  }
  return { app, auth: authInstance!, db: dbInstance! };
}

export const { auth, db } = initFirebase();
export const googleProvider = new GoogleAuthProvider();

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const currentUser = auth.currentUser;
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: currentUser?.uid,
      email: currentUser?.email,
      emailVerified: currentUser?.emailVerified,
      isAnonymous: currentUser?.isAnonymous,
      tenantId: currentUser?.tenantId,
      providerInfo:
        currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Startup connectivity probe required by error-handling guidelines
let connectionChecked = false;
export async function testConnection(): Promise<void> {
  if (connectionChecked) return;
  connectionChecked = true;
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

void testConnection();

function toMillis(ts: unknown): number {
  if (ts instanceof Timestamp) return ts.toMillis();
  if (typeof ts === 'object' && ts !== null && 'seconds' in ts) {
    const seconds = Number((ts as { seconds: unknown }).seconds);
    return Number.isFinite(seconds) ? seconds * 1000 : Date.now();
  }
  return Date.now();
}

function mapNewsDoc(id: string, data: Record<string, unknown>, publishedFallback: boolean): NewsArticle {
  return {
    id,
    title: typeof data.title === 'string' ? data.title : '',
    summary: typeof data.summary === 'string' ? data.summary : '',
    content: typeof data.content === 'string' ? data.content : '',
    category: (typeof data.category === 'string' ? data.category : 'Кампус') as NewsCategory,
    imageUrl: typeof data.imageUrl === 'string' ? data.imageUrl : '',
    published: typeof data.published === 'boolean' ? data.published : publishedFallback,
    authorUid: typeof data.authorUid === 'string' ? data.authorUid : '',
    authorEmail: typeof data.authorEmail === 'string' ? data.authorEmail : '',
    createdAtMs: toMillis(data.createdAt),
    updatedAtMs: toMillis(data.updatedAt),
  };
}

export async function fetchPublishedNews(maxCount: 15 | 50): Promise<NewsArticle[]> {
  const safeLimit = Math.min(Math.max(1, maxCount), 50);
  const path = 'news';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(safeLimit));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((d) => mapNewsDoc(d.id, d.data(), true));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchAdminDrafts(): Promise<NewsArticle[]> {
  const path = 'news_drafts';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(50));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((d) => mapNewsDoc(d.id, d.data(), false));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

function generateSafeDocId(prefix: string): string {
  const rand =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().replace(/-/g, '').slice(0, 14)
      : Math.random().toString(36).slice(2, 12);
  return `${prefix}_${Date.now()}_${rand}`;
}

export async function saveNewsArticle(
  user: User,
  payload: {
    id?: string;
    wasPublished?: boolean;
    title: string;
    summary: string;
    content: string;
    category: NewsCategory;
    imageUrl: string;
    published: boolean;
  }
): Promise<string> {
  if (!user.emailVerified || !isAllowedAdminEmail(user.email)) {
    throw new Error('Доступ запрещён: требуется подтверждённый email администратора.');
  }

  const targetCollection = payload.published ? 'news' : 'news_drafts';
  const prevCollection = payload.wasPublished ? 'news' : 'news_drafts';
  const docId = payload.id && /^[a-zA-Z0-9_-]{1,128}$/.test(payload.id)
    ? payload.id
    : generateSafeDocId('news');

  const cleanTitle = sanitizeSingleLine(payload.title, BLUEPRINT_LIMITS.newsTitleMax);
  const cleanSummary = sanitizePlainText(payload.summary, BLUEPRINT_LIMITS.newsSummaryMax);
  const cleanContent = sanitizePlainText(payload.content, BLUEPRINT_LIMITS.newsContentMax);
  const cleanImageUrl = payload.imageUrl.trim().slice(0, BLUEPRINT_LIMITS.newsImageUrlMax);

  const isUpdateInSameCollection = Boolean(payload.id) && targetCollection === prevCollection;

  try {
    if (isUpdateInSameCollection) {
      await updateDoc(doc(db, targetCollection, docId), {
        title: cleanTitle,
        summary: cleanSummary,
        content: cleanContent,
        category: payload.category,
        imageUrl: cleanImageUrl,
        published: payload.published,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(doc(db, targetCollection, docId), {
        title: cleanTitle,
        summary: cleanSummary,
        content: cleanContent,
        category: payload.category,
        imageUrl: cleanImageUrl,
        published: payload.published,
        authorUid: user.uid,
        authorEmail: user.email!,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      if (payload.id && prevCollection !== targetCollection) {
        await deleteDoc(doc(db, prevCollection, docId));
      }
    }
    return docId;
  } catch (error) {
    handleFirestoreError(
      error,
      isUpdateInSameCollection ? OperationType.UPDATE : OperationType.CREATE,
      `${targetCollection}/${docId}`
    );
  }
}

export async function deleteNewsArticle(id: string, isPublished: boolean): Promise<void> {
  const colName = isPublished ? 'news' : 'news_drafts';
  try {
    await deleteDoc(doc(db, colName, id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `${colName}/${id}`);
  }
}

export async function submitAdmissionApplication(payload: {
  fullName: string;
  phone: string;
  directionId: string;
  studyLanguage: 'ru' | 'uz';
  branchId: 'chilonzor' | 'sergeli' | 'yunusobod' | 'german';
  consent: boolean;
}): Promise<string> {
  const appId = generateSafeDocId('app');
  const path = `applications/${appId}`;
  try {
    await setDoc(doc(db, 'applications', appId), {
      fullName: sanitizeSingleLine(payload.fullName, BLUEPRINT_LIMITS.appNameMax),
      phone: payload.phone,
      directionId: sanitizeSingleLine(payload.directionId, 60),
      studyLanguage: payload.studyLanguage,
      branchId: payload.branchId,
      consent: payload.consent,
      status: 'new',
      createdAt: serverTimestamp(),
    });
    return appId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchApplications(): Promise<AdmissionApplication[]> {
  const path = 'applications';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(50));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        fullName: typeof data.fullName === 'string' ? data.fullName : '',
        phone: typeof data.phone === 'string' ? data.phone : '',
        directionId: typeof data.directionId === 'string' ? data.directionId : '',
        studyLanguage: data.studyLanguage === 'uz' ? 'uz' : 'ru',
        branchId: (data.branchId ?? 'chilonzor') as AdmissionApplication['branchId'],
        consent: Boolean(data.consent),
        status: (data.status ?? 'new') as AdmissionApplication['status'],
        createdAtMs: toMillis(data.createdAt),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateApplicationStatus(
  id: string,
  status: AdmissionApplication['status']
): Promise<void> {
  try {
    await updateDoc(doc(db, 'applications', id), { status });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `applications/${id}`);
  }
}

export async function deleteApplication(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'applications', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `applications/${id}`);
  }
}

export async function signInAdminWithEmail(email: string, password: string): Promise<User> {
  const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
  return cred.user;
}

export async function signInAdminWithGoogle(): Promise<User> {
  const cred = await signInWithPopup(auth, googleProvider);
  return cred.user;
}

export async function resendVerificationEmail(user: User): Promise<void> {
  await sendEmailVerification(user);
}

export async function signOutAdmin(): Promise<void> {
  await signOut(auth);
}
