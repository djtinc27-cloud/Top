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
  getDoc,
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
  isRootAdminEmail,
  isValidAdminEmail,
  sanitizePlainText,
  sanitizeSingleLine,
} from '@/src/security/validation';
import type {
  AdminAccessRequestRecord,
  AdminPermissions,
  AdminRoleRecord,
  AdmissionApplication,
  CertificateRecord,
  CertificateType,
  NewsArticle,
  NewsCategory,
  TeacherProfile,
} from '@/src/types';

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

function mapTeacherDoc(
  id: string,
  data: Record<string, unknown>,
  publishedFallback: boolean
): TeacherProfile {
  const lang = data.teachingLanguage;
  const teachingLanguage =
    lang === 'ru' || lang === 'uz' || lang === 'de' || lang === 'ru-uz' ? lang : 'ru-uz';
  return {
    id,
    fullName: typeof data.fullName === 'string' ? data.fullName : '',
    roleTitle: typeof data.roleTitle === 'string' ? data.roleTitle : '',
    directionId: typeof data.directionId === 'string' ? data.directionId : 'programming',
    experienceYears:
      typeof data.experienceYears === 'number' && Number.isFinite(data.experienceYears)
        ? Math.max(0, Math.round(data.experienceYears))
        : 5,
    teachingLanguage,
    bio: typeof data.bio === 'string' ? data.bio : '',
    education: typeof data.education === 'string' ? data.education : '',
    subjects: typeof data.subjects === 'string' ? data.subjects : '',
    achievements: typeof data.achievements === 'string' ? data.achievements : '',
    photoUrl: typeof data.photoUrl === 'string' ? data.photoUrl : '',
    diplomaTitle: typeof data.diplomaTitle === 'string' ? data.diplomaTitle : '',
    diplomaUrl: typeof data.diplomaUrl === 'string' ? data.diplomaUrl : '',
    displayOrder:
      typeof data.displayOrder === 'number' && Number.isFinite(data.displayOrder)
        ? Math.max(0, Math.round(data.displayOrder))
        : 10,
    published: typeof data.published === 'boolean' ? data.published : publishedFallback,
    authorUid: typeof data.authorUid === 'string' ? data.authorUid : '',
    authorEmail: typeof data.authorEmail === 'string' ? data.authorEmail : '',
    createdAtMs: toMillis(data.createdAt),
    updatedAtMs: toMillis(data.updatedAt),
  };
}

function mapCertificateDoc(
  id: string,
  data: Record<string, unknown>,
  publishedFallback: boolean
): CertificateRecord {
  const certType: CertificateType = data.type === 'teacher' ? 'teacher' : 'student';
  return {
    id,
    title: typeof data.title === 'string' ? data.title : '',
    recipientName: typeof data.recipientName === 'string' ? data.recipientName : '',
    type: certType,
    teacherId: typeof data.teacherId === 'string' ? data.teacherId : '',
    teacherName: typeof data.teacherName === 'string' ? data.teacherName : '',
    issuer: typeof data.issuer === 'string' ? data.issuer : '',
    issueYear: typeof data.issueYear === 'string' ? data.issueYear : '',
    description: typeof data.description === 'string' ? data.description : '',
    imageUrl: typeof data.imageUrl === 'string' ? data.imageUrl : '',
    published: typeof data.published === 'boolean' ? data.published : publishedFallback,
    authorUid: typeof data.authorUid === 'string' ? data.authorUid : '',
    authorEmail: typeof data.authorEmail === 'string' ? data.authorEmail : '',
    createdAtMs: toMillis(data.createdAt),
    updatedAtMs: toMillis(data.updatedAt),
  };
}

function generateSafeDocId(prefix: string): string {
  const rand =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().replace(/-/g, '').slice(0, 14)
      : Math.random().toString(36).slice(2, 12);
  return `${prefix}_${Date.now()}_${rand}`;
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

export async function fetchPublishedNewsById(newsId: string): Promise<NewsArticle | null> {
  if (!newsId || !/^[a-zA-Z0-9_-]{1,128}$/.test(newsId)) return null;
  const path = `news/${newsId}`;
  try {
    const snap = await getDoc(doc(db, 'news', newsId));
    if (!snap.exists()) return null;
    return mapNewsDoc(snap.id, snap.data(), true);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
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
  if (!user.emailVerified || !user.email) {
    throw new Error('Доступ запрещён: требуется подтверждённый email администратора.');
  }

  const targetCollection = payload.published ? 'news' : 'news_drafts';
  const prevCollection = payload.wasPublished ? 'news' : 'news_drafts';
  const docId =
    payload.id && /^[a-zA-Z0-9_-]{1,128}$/.test(payload.id)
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

// ============================================================
// Teachers & Verified Diplomas CRUD
// ============================================================

export async function fetchPublishedTeachers(maxCount = 50): Promise<TeacherProfile[]> {
  const safeLimit = Math.min(Math.max(1, maxCount), 50);
  const path = 'teachers';
  try {
    const q = query(collection(db, path), orderBy('displayOrder', 'asc'), limit(safeLimit));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((d) => mapTeacherDoc(d.id, d.data(), true));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchPublishedTeacherById(teacherId: string): Promise<TeacherProfile | null> {
  if (!teacherId || !/^[a-zA-Z0-9_-]{1,128}$/.test(teacherId)) return null;
  const path = `teachers/${teacherId}`;
  try {
    const snap = await getDoc(doc(db, 'teachers', teacherId));
    if (!snap.exists()) return null;
    return mapTeacherDoc(snap.id, snap.data(), true);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function fetchTeacherDrafts(): Promise<TeacherProfile[]> {
  const path = 'teacher_drafts';
  try {
    const q = query(collection(db, path), orderBy('displayOrder', 'asc'), limit(50));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((d) => mapTeacherDoc(d.id, d.data(), false));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveTeacherProfile(
  user: User,
  payload: {
    id?: string;
    wasPublished?: boolean;
    fullName: string;
    roleTitle: string;
    directionId: string;
    experienceYears: number;
    teachingLanguage: 'ru' | 'uz' | 'de' | 'ru-uz';
    bio: string;
    education?: string;
    subjects?: string;
    achievements?: string;
    photoUrl: string;
    diplomaTitle: string;
    diplomaUrl: string;
    displayOrder: number;
    published: boolean;
  }
): Promise<string> {
  if (!user.emailVerified || !user.email) {
    throw new Error('Доступ запрещён: требуется подтверждённый email администратора.');
  }

  const targetCollection = payload.published ? 'teachers' : 'teacher_drafts';
  const prevCollection = payload.wasPublished ? 'teachers' : 'teacher_drafts';
  const docId =
    payload.id && /^[a-zA-Z0-9_-]{1,128}$/.test(payload.id)
      ? payload.id
      : generateSafeDocId('teacher');

  const cleanPayload = {
    fullName: sanitizeSingleLine(payload.fullName, BLUEPRINT_LIMITS.teacherNameMax),
    roleTitle: sanitizeSingleLine(payload.roleTitle, BLUEPRINT_LIMITS.teacherRoleMax),
    directionId: sanitizeSingleLine(payload.directionId, 60),
    experienceYears: Math.min(60, Math.max(0, Math.round(Number(payload.experienceYears) || 0))),
    teachingLanguage: payload.teachingLanguage,
    bio: sanitizePlainText(payload.bio, BLUEPRINT_LIMITS.teacherBioMax),
    education: sanitizeSingleLine(payload.education || '', BLUEPRINT_LIMITS.teacherEducationMax),
    subjects: sanitizeSingleLine(payload.subjects || '', BLUEPRINT_LIMITS.teacherSubjectsMax),
    achievements: sanitizePlainText(payload.achievements || '', BLUEPRINT_LIMITS.teacherAchievementsMax),
    photoUrl: payload.photoUrl.trim().slice(0, BLUEPRINT_LIMITS.newsImageUrlMax),
    diplomaTitle: sanitizeSingleLine(payload.diplomaTitle, BLUEPRINT_LIMITS.teacherDiplomaTitleMax),
    diplomaUrl: payload.diplomaUrl.trim().slice(0, BLUEPRINT_LIMITS.newsImageUrlMax),
    displayOrder: Math.min(999, Math.max(0, Math.round(Number(payload.displayOrder) || 1))),
    published: payload.published,
  };

  const isUpdateInSameCollection = Boolean(payload.id) && targetCollection === prevCollection;

  try {
    if (isUpdateInSameCollection) {
      await updateDoc(doc(db, targetCollection, docId), {
        ...cleanPayload,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(doc(db, targetCollection, docId), {
        ...cleanPayload,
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

export async function deleteTeacherProfile(id: string, isPublished: boolean): Promise<void> {
  const colName = isPublished ? 'teachers' : 'teacher_drafts';
  try {
    await deleteDoc(doc(db, colName, id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `${colName}/${id}`);
  }
}

// ============================================================
// Student & Teacher Certificates CRUD
// ============================================================

export async function fetchPublishedCertificates(maxCount = 50): Promise<CertificateRecord[]> {
  const safeLimit = Math.min(Math.max(1, maxCount), 50);
  const path = 'certificates';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(safeLimit));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((d) => mapCertificateDoc(d.id, d.data(), true));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchCertificateDrafts(): Promise<CertificateRecord[]> {
  const path = 'certificate_drafts';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(50));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((d) => mapCertificateDoc(d.id, d.data(), false));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveCertificate(
  user: User,
  payload: {
    id?: string;
    wasPublished?: boolean;
    title: string;
    recipientName: string;
    type: CertificateType;
    teacherId?: string;
    teacherName?: string;
    issuer: string;
    issueYear: string;
    description?: string;
    imageUrl: string;
    published: boolean;
  }
): Promise<string> {
  if (!user.emailVerified || !user.email) {
    throw new Error('Доступ запрещён: требуется подтверждённый email администратора.');
  }

  const targetCollection = payload.published ? 'certificates' : 'certificate_drafts';
  const prevCollection = payload.wasPublished ? 'certificates' : 'certificate_drafts';
  const docId =
    payload.id && /^[a-zA-Z0-9_-]{1,128}$/.test(payload.id)
      ? payload.id
      : generateSafeDocId('cert');

  const cleanPayload = {
    title: sanitizeSingleLine(payload.title, BLUEPRINT_LIMITS.certTitleMax),
    recipientName: sanitizeSingleLine(payload.recipientName, BLUEPRINT_LIMITS.certRecipientMax),
    type: payload.type,
    teacherId: payload.type === 'teacher' ? sanitizeSingleLine(payload.teacherId || '', 128) : '',
    teacherName:
      payload.type === 'teacher'
        ? sanitizeSingleLine(payload.teacherName || '', BLUEPRINT_LIMITS.certRecipientMax)
        : '',
    issuer: sanitizeSingleLine(payload.issuer, BLUEPRINT_LIMITS.certIssuerMax),
    issueYear: sanitizeSingleLine(payload.issueYear, BLUEPRINT_LIMITS.certYearMax),
    description: sanitizePlainText(payload.description || '', BLUEPRINT_LIMITS.certDescriptionMax),
    imageUrl: payload.imageUrl.trim().slice(0, BLUEPRINT_LIMITS.newsImageUrlMax),
    published: payload.published,
  };

  const isUpdateInSameCollection = Boolean(payload.id) && targetCollection === prevCollection;

  try {
    if (isUpdateInSameCollection) {
      await updateDoc(doc(db, targetCollection, docId), {
        ...cleanPayload,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(doc(db, targetCollection, docId), {
        ...cleanPayload,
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

export async function deleteCertificate(id: string, isPublished: boolean): Promise<void> {
  const colName = isPublished ? 'certificates' : 'certificate_drafts';
  try {
    await deleteDoc(doc(db, colName, id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `${colName}/${id}`);
  }
}

// ============================================================
// Applications
// ============================================================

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

// ============================================================
// Auth & RBAC
// ============================================================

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

export async function fetchMyAdminPermissions(user: User): Promise<AdminPermissions> {
  if (!user.email || !user.emailVerified) {
    return {
      isRoot: false,
      canManageNews: false,
      canManageTeachers: false,
      canManageApplications: false,
      canManageAdmins: false,
    };
  }

  const normalizedEmail = user.email.trim().toLowerCase();
  if (isRootAdminEmail(normalizedEmail)) {
    return {
      isRoot: true,
      canManageNews: true,
      canManageTeachers: true,
      canManageApplications: true,
      canManageAdmins: true,
    };
  }

  const path = `admin_roles/${normalizedEmail}`;
  try {
    const snap = await getDoc(doc(db, 'admin_roles', normalizedEmail));
    if (!snap.exists()) {
      return {
        isRoot: false,
        canManageNews: false,
        canManageTeachers: false,
        canManageApplications: false,
        canManageAdmins: false,
      };
    }
    const data = snap.data();
    const canManageNews = Boolean(data.canManageNews);
    return {
      isRoot: false,
      canManageNews,
      canManageTeachers:
        typeof data.canManageTeachers === 'boolean' ? data.canManageTeachers : canManageNews,
      canManageApplications: Boolean(data.canManageApplications),
      canManageAdmins: Boolean(data.canManageAdmins),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function fetchAdminRoles(): Promise<AdminRoleRecord[]> {
  const path = 'admin_roles';
  try {
    const q = query(collection(db, path), orderBy('updatedAt', 'desc'), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      const canManageNews = Boolean(data.canManageNews);
      return {
        email: typeof data.email === 'string' ? data.email : d.id,
        canManageNews,
        canManageTeachers:
          typeof data.canManageTeachers === 'boolean' ? data.canManageTeachers : canManageNews,
        canManageApplications: Boolean(data.canManageApplications),
        canManageAdmins: Boolean(data.canManageAdmins),
        note: typeof data.note === 'string' ? data.note : '',
        addedByUid: typeof data.addedByUid === 'string' ? data.addedByUid : '',
        addedByEmail: typeof data.addedByEmail === 'string' ? data.addedByEmail : '',
        createdAtMs: toMillis(data.createdAt),
        updatedAtMs: toMillis(data.updatedAt),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveAdminRole(
  actor: User,
  payload: {
    email: string;
    canManageNews: boolean;
    canManageTeachers: boolean;
    canManageApplications: boolean;
    canManageAdmins: boolean;
    note?: string;
  }
): Promise<void> {
  if (!actor.email || !actor.emailVerified) {
    throw new Error('Требуется подтверждённый аккаунт.');
  }
  const targetEmail = payload.email.trim().toLowerCase();
  if (!isValidAdminEmail(targetEmail)) {
    throw new Error('Введите корректный email пользователя из Firebase Authentication.');
  }
  if (isRootAdminEmail(targetEmail)) {
    throw new Error('Главный администратор уже обладает постоянным полным доступом.');
  }

  const cleanNote = sanitizeSingleLine(payload.note || '', BLUEPRINT_LIMITS.roleNoteMax);
  const roleRef = doc(db, 'admin_roles', targetEmail);
  const path = `admin_roles/${targetEmail}`;

  try {
    const existingSnap = await getDoc(roleRef);
    if (existingSnap.exists()) {
      await updateDoc(roleRef, {
        canManageNews: Boolean(payload.canManageNews),
        canManageTeachers: Boolean(payload.canManageTeachers),
        canManageApplications: Boolean(payload.canManageApplications),
        canManageAdmins: Boolean(payload.canManageAdmins),
        note: cleanNote,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(roleRef, {
        email: targetEmail,
        canManageNews: Boolean(payload.canManageNews),
        canManageTeachers: Boolean(payload.canManageTeachers),
        canManageApplications: Boolean(payload.canManageApplications),
        canManageAdmins: Boolean(payload.canManageAdmins),
        note: cleanNote,
        addedByUid: actor.uid,
        addedByEmail: actor.email.trim().toLowerCase(),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteAdminRole(email: string): Promise<void> {
  const targetEmail = email.trim().toLowerCase();
  if (isRootAdminEmail(targetEmail)) {
    throw new Error('Нельзя удалить главного администратора.');
  }
  const path = `admin_roles/${targetEmail}`;
  try {
    await deleteDoc(doc(db, 'admin_roles', targetEmail));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function submitAccessRequest(user: User): Promise<void> {
  if (!user.email || !user.emailVerified) {
    throw new Error('Сначала подтвердите email.');
  }
  const path = `access_requests/${user.uid}`;
  try {
    await setDoc(doc(db, 'access_requests', user.uid), {
      uid: user.uid,
      email: user.email.trim().toLowerCase(),
      requestedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchAccessRequests(): Promise<AdminAccessRequestRecord[]> {
  const path = 'access_requests';
  try {
    const q = query(collection(db, path), orderBy('requestedAt', 'desc'), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        uid: typeof data.uid === 'string' ? data.uid : d.id,
        email: typeof data.email === 'string' ? data.email : '',
        requestedAtMs: toMillis(data.requestedAt),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function dismissAccessRequest(uid: string): Promise<void> {
  const path = `access_requests/${uid}`;
  try {
    await deleteDoc(doc(db, 'access_requests', uid));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
