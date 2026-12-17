export type Language = 'ru' | 'uz' | 'en';

export type DirectionCategory = 'all' | 'it-design' | 'business-hospitality' | 'lab-bio';

export type GalleryCategory = 'all' | 'campuses' | 'classes-labs' | 'dorm-events';

export interface LocalizedText {
  ru: string;
  uz: string;
  en: string;
}

export interface Direction {
  id: string;
  code: string;
  category: Exclude<DirectionCategory, 'all'>;
  title: LocalizedText;
  summary: LocalizedText;
  outcome: LocalizedText;
  duration: LocalizedText;
  image?: string;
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
  canManageApplications: boolean;
  canManageAdmins: boolean;
}

export interface AdminRoleRecord {
  email: string;
  canManageNews: boolean;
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
