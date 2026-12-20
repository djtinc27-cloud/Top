export type Language = 'ru' | 'uz' | 'de';

export type DirectionCategory = 'all' | 'it-design' | 'business-hospitality' | 'lab-bio';

export type GalleryCategory = 'all' | 'campuses' | 'classes-labs' | 'dorm-events';

export interface LocalizedText {
  ru: string;
  uz: string;
  de: string;
}

export interface StudyProcessStep {
  phase: LocalizedText;
  title: LocalizedText;
  detail: LocalizedText;
}

export interface DirectionStudyProcess {
  rhythm: LocalizedText;
  schedule: LocalizedText;
  steps: StudyProcessStep[];
  tools: LocalizedText[];
  internship: LocalizedText;
}

export interface Direction {
  id: string;
  slug: string;
  code: string;
  category: Exclude<DirectionCategory, 'all'>;
  title: LocalizedText;
  summary: LocalizedText;
  outcome: LocalizedText;
  duration: LocalizedText;
  examSubjects: LocalizedText;
  studyFormat: LocalizedText;
  modules: LocalizedText[];
  careerPaths: LocalizedText[];
  studyProcess: DirectionStudyProcess;
  image?: string;
}

export interface TeacherProfile {
  id: string;
  fullName: string;
  roleTitle: string;
  directionId: string;
  experienceYears: number;
  teachingLanguage: 'ru' | 'uz' | 'de' | 'ru-uz';
  bio: string;
  education?: string;
  subjects?: string;
  achievements?: string;
  photoUrl?: string;
  diplomaTitle?: string;
  diplomaUrl?: string;
  displayOrder: number;
  published: boolean;
  authorUid: string;
  authorEmail: string;
  createdAtMs: number;
  updatedAtMs: number;
}

export type CertificateType = 'student' | 'teacher';

export interface CertificateRecord {
  id: string;
  title: string;
  recipientName: string;
  type: CertificateType;
  teacherId?: string;
  teacherName?: string;
  issuer: string;
  issueYear: string;
  description?: string;
  imageUrl?: string;
  published: boolean;
  authorUid: string;
  authorEmail: string;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface PartnerLogo {
  id: string;
  logoUrl: string;
  name: string;
  countryOrSector: string;
}

export interface GalleryPhoto {
  id: string;
  category: Exclude<GalleryCategory, 'all'>;
  imageUrl: string;
  fallbackUrl?: string;
  title: LocalizedText;
  caption: LocalizedText;
  location: LocalizedText;
}

export interface Branch {
  id: 'chilonzor' | 'sergeli' | 'yunusobod' | 'german';
  isMain?: boolean;
  isPriority?: boolean;
  name: LocalizedText;
  district: LocalizedText;
  address: string;
  altAddress?: string;
  coordinatesDms: string;
  lat: number;
  lng: number;
  schedule: string;
  note: LocalizedText;
}

export interface LicenseDocument {
  id: string;
  title: LocalizedText;
  url: string;
}

export interface ObjectionCard {
  id: string;
  concern: LocalizedText;
  proof: LocalizedText;
  metric: LocalizedText;
}

export interface OutcomePathway {
  id: string;
  badge: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  highlights: [LocalizedText, LocalizedText];
}

export interface RoadmapStep {
  step: string;
  period: LocalizedText;
  title: LocalizedText;
  detail: LocalizedText;
}

export type NewsCategory = 'Набор' | 'Олимпиады' | 'Партнёры' | 'Кампус';

export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: NewsCategory;
  imageUrl?: string;
  published: boolean;
  authorUid: string;
  authorEmail: string;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface AdmissionApplication {
  id: string;
  fullName: string;
  phone: string;
  directionId: string;
  studyLanguage: 'ru' | 'uz';
  branchId: Branch['id'];
  consent: boolean;
  status: 'new' | 'contacted' | 'enrolled';
  createdAtMs: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  createdAt: number;
  isError?: boolean;
}

export interface AdminPermissions {
  isRoot: boolean;
  canManageNews: boolean;
  canManageTeachers: boolean;
  canManageApplications: boolean;
  canManageAdmins: boolean;
}

export interface AdminRoleRecord {
  email: string;
  canManageNews: boolean;
  canManageTeachers: boolean;
  canManageApplications: boolean;
  canManageAdmins: boolean;
  note: string;
  addedByUid: string;
  addedByEmail: string;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface AdminAccessRequestRecord {
  uid: string;
  email: string;
  requestedAtMs: number;
}
