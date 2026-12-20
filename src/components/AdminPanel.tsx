import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  AlertCircle,
  Award,
  CheckCircle2,
  Edit3,
  GraduationCap,
  KeyRound,
  LogOut,
  Plus,
  Search,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  UserCheck,
  UserPlus,
  Users,
} from 'lucide-react';
import {
  auth,
  deleteAdminRole,
  deleteApplication,
  deleteCertificate,
  deleteNewsArticle,
  deleteTeacherProfile,
  dismissAccessRequest,
  fetchAccessRequests,
  fetchAdminDrafts,
  fetchAdminRoles,
  fetchApplications,
  fetchCertificateDrafts,
  fetchMyAdminPermissions,
  fetchPublishedCertificates,
  fetchPublishedNews,
  fetchPublishedTeachers,
  fetchTeacherDrafts,
  resendVerificationEmail,
  saveAdminRole,
  saveCertificate,
  saveNewsArticle,
  saveTeacherProfile,
  signInAdminWithEmail,
  signInAdminWithGoogle,
  signOutAdmin,
  submitAccessRequest,
  updateApplicationStatus,
} from '@/src/services/firebase';
import {
  BLUEPRINT_LIMITS,
  isValidAdminEmail,
  KNOWN_STAFF_EMAILS,
  NEWS_CATEGORIES,
  ROOT_ADMIN_EMAIL,
  validateCertificateInput,
  validateNewsInput,
  validateTeacherInput,
} from '@/src/security/validation';
import { BRANCHES, DEFAULT_CERTIFICATES, DEFAULT_TEACHERS, DIRECTIONS } from '@/src/data/topexData';
import type {
  AdminAccessRequestRecord,
  AdminPermissions,
  AdminRoleRecord,
  AdmissionApplication,
  CertificateRecord,
  CertificateType,
  Language,
  NewsArticle,
  NewsCategory,
  TeacherProfile,
} from '@/src/types';

interface AdminPanelProps {
  language: Language;
  onNewsMutated: () => void;
  onTeachersMutated?: () => void;
  onCertificatesMutated?: () => void;
}

const EMPTY_PERMS: AdminPermissions = {
  isRoot: false,
  canManageNews: false,
  canManageTeachers: false,
  canManageApplications: false,
  canManageAdmins: false,
};

export function AdminPanel({
  language,
  onNewsMutated,
  onTeachersMutated,
  onCertificatesMutated,
}: AdminPanelProps) {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [permsLoading, setPermsLoading] = useState(false);
  const [perms, setPerms] = useState<AdminPermissions>(EMPTY_PERMS);

  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);
  const [verificationSent, setVerificationSent] = useState(false);
  const [accessRequestSent, setAccessRequestSent] = useState(false);
  const [accessRequestLoading, setAccessRequestLoading] = useState(false);

  const [activeTab, setActiveTab] = useState<
    'news' | 'teachers' | 'certificates' | 'applications' | 'admins'
  >('news');
  const [newsList, setNewsList] = useState<NewsArticle[]>([]);
  const [teachersList, setTeachersList] = useState<TeacherProfile[]>([]);
  const [certificatesList, setCertificatesList] = useState<CertificateRecord[]>([]);
  const [appsList, setAppsList] = useState<AdmissionApplication[]>([]);
  const [adminRoles, setAdminRoles] = useState<AdminRoleRecord[]>([]);
  const [accessRequests, setAccessRequests] = useState<AdminAccessRequestRecord[]>([]);
  const [dataLoading, setDataLoading] = useState(false);
  const [dataError, setDataError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [teacherSearchQuery, setTeacherSearchQuery] = useState('');
  const [certSearchQuery, setCertSearchQuery] = useState('');

  // News Editor state
  const [editingId, setEditingId] = useState<string | undefined>(undefined);
  const [editingWasPublished, setEditingWasPublished] = useState<boolean>(true);
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState<NewsCategory>('Набор');
  const [imageUrl, setImageUrl] = useState('');
  const [published, setPublished] = useState(true);
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  // Teacher & Diploma Editor state
  const [editingTeacherId, setEditingTeacherId] = useState<string | undefined>(undefined);
  const [editingTeacherWasPublished, setEditingTeacherWasPublished] = useState<boolean>(true);
  const [teacherName, setTeacherName] = useState('');
  const [teacherRole, setTeacherRole] = useState('');
  const [teacherDirectionId, setTeacherDirectionId] = useState(DIRECTIONS[0].id);
  const [teacherExperience, setTeacherExperience] = useState('5');
  const [teacherLanguage, setTeacherLanguage] = useState<'ru' | 'uz' | 'de' | 'ru-uz'>('ru-uz');
  const [teacherBio, setTeacherBio] = useState('');
  const [teacherEducation, setTeacherEducation] = useState('');
  const [teacherSubjects, setTeacherSubjects] = useState('');
  const [teacherAchievements, setTeacherAchievements] = useState('');
  const [teacherPhotoUrl, setTeacherPhotoUrl] = useState('');
  const [teacherDiplomaTitle, setTeacherDiplomaTitle] = useState('');
  const [teacherDiplomaUrl, setTeacherDiplomaUrl] = useState('');
  const [teacherDisplayOrder, setTeacherDisplayOrder] = useState('10');
  const [teacherPublished, setTeacherPublished] = useState(true);
  const [teacherFormError, setTeacherFormError] = useState<string | null>(null);
  const [teacherFormSuccess, setTeacherFormSuccess] = useState<string | null>(null);
  const [teacherSaving, setTeacherSaving] = useState(false);

  // Certificate Editor state
  const [editingCertId, setEditingCertId] = useState<string | undefined>(undefined);
  const [editingCertWasPublished, setEditingCertWasPublished] = useState<boolean>(true);
  const [certType, setCertType] = useState<CertificateType>('student');
  const [certTitle, setCertTitle] = useState('');
  const [certRecipientName, setCertRecipientName] = useState('');
  const [certTeacherId, setCertTeacherId] = useState('');
  const [certIssuer, setCertIssuer] = useState('');
  const [certIssueYear, setCertIssueYear] = useState(String(new Date().getFullYear()));
  const [certDescription, setCertDescription] = useState('');
  const [certImageUrl, setCertImageUrl] = useState('');
  const [certPublished, setCertPublished] = useState(true);
  const [certFormError, setCertFormError] = useState<string | null>(null);
  const [certFormSuccess, setCertFormSuccess] = useState<string | null>(null);
  const [certSaving, setCertSaving] = useState(false);

  // Admin Role Assignment form state
  const [roleEmail, setRoleEmail] = useState('');
  const [roleNote, setRoleNote] = useState('');
  const [permNews, setPermNews] = useState(true);
  const [permTeachers, setPermTeachers] = useState(true);
  const [permApps, setPermApps] = useState(true);
  const [permAdmins, setPermAdmins] = useState(false);
  const [roleSaving, setRoleSaving] = useState(false);
  const [roleError, setRoleError] = useState<string | null>(null);
  const [roleSuccess, setRoleSuccess] = useState<string | null>(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
      setAccessRequestSent(false);
      if (!currentUser) {
        setPerms(EMPTY_PERMS);
      }
    });
    return unsub;
  }, []);

  const hasAnyAdminAccess =
    perms.isRoot ||
    perms.canManageNews ||
    perms.canManageTeachers ||
    perms.canManageApplications ||
    perms.canManageAdmins;

  const loadPermissions = useCallback(async (currentUser: User | null) => {
    if (!currentUser || !currentUser.emailVerified) {
      setPerms(EMPTY_PERMS);
      return;
    }
    setPermsLoading(true);
    try {
      const resolved = await fetchMyAdminPermissions(currentUser);
      setPerms(resolved);
      if (resolved.canManageNews) {
        setActiveTab((prev) =>
          (prev === 'teachers' || prev === 'certificates') && resolved.canManageTeachers
            ? prev
            : prev === 'applications' && resolved.canManageApplications
            ? prev
            : prev === 'admins' && resolved.canManageAdmins
            ? prev
            : 'news'
        );
      } else if (resolved.canManageTeachers) {
        setActiveTab('teachers');
      } else if (resolved.canManageApplications) {
        setActiveTab('applications');
      } else if (resolved.canManageAdmins) {
        setActiveTab('admins');
      }
    } catch {
      setPerms(EMPTY_PERMS);
    } finally {
      setPermsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (authReady && user) {
      void loadPermissions(user);
    }
  }, [authReady, user, loadPermissions]);

  const loadAdminData = useCallback(async () => {
    if (!hasAnyAdminAccess) return;
    setDataLoading(true);
    setDataError(null);
    try {
      const [
        publishedItems,
        draftItems,
        publishedTeachers,
        draftTeachers,
        publishedCerts,
        draftCerts,
        apps,
        roles,
        requests,
      ] = await Promise.all([
        perms.canManageNews ? fetchPublishedNews(50) : Promise.resolve([]),
        perms.canManageNews ? fetchAdminDrafts() : Promise.resolve([]),
        perms.canManageTeachers ? fetchPublishedTeachers(50) : Promise.resolve([]),
        perms.canManageTeachers ? fetchTeacherDrafts() : Promise.resolve([]),
        perms.canManageTeachers ? fetchPublishedCertificates(50) : Promise.resolve([]),
        perms.canManageTeachers ? fetchCertificateDrafts() : Promise.resolve([]),
        perms.canManageApplications ? fetchApplications() : Promise.resolve([]),
        perms.canManageAdmins ? fetchAdminRoles() : Promise.resolve([]),
        perms.canManageAdmins ? fetchAccessRequests() : Promise.resolve([]),
      ]);

      const combinedNews = [...draftItems, ...publishedItems]
        .sort((a, b) => b.createdAtMs - a.createdAtMs)
        .slice(0, 50);
      const combinedTeachers = [...draftTeachers, ...publishedTeachers]
        .sort((a, b) => a.displayOrder - b.displayOrder || b.updatedAtMs - a.updatedAtMs)
        .slice(0, 50);
      const combinedCerts = [...draftCerts, ...publishedCerts]
        .sort((a, b) => b.createdAtMs - a.createdAtMs)
        .slice(0, 50);
      setNewsList(combinedNews);
      setTeachersList(combinedTeachers);
      setCertificatesList(combinedCerts);
      setAppsList(apps);
      setAdminRoles(roles);
      setAccessRequests(requests);
    } catch {
      setDataError('Не удалось загрузить данные из Firestore. Проверьте права доступа и сеть.');
    } finally {
      setDataLoading(false);
    }
  }, [
    hasAnyAdminAccess,
    perms.canManageAdmins,
    perms.canManageApplications,
    perms.canManageNews,
    perms.canManageTeachers,
  ]);

  useEffect(() => {
    if (authReady && hasAnyAdminAccess) {
      void loadAdminData();
    }
  }, [authReady, hasAnyAdminAccess, loadAdminData]);

  const handleEmailLogin = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthLoading(true);
    try {
      await signInAdminWithEmail(emailInput, passwordInput);
      setPasswordInput('');
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      if (msg.includes('operation-not-allowed')) {
        setAuthError(
          'Провайдер Email/Password не включён в Firebase Console (Authentication → Sign-in method). Включите его или войдите через Google.'
        );
      } else {
        setAuthError('Неверный email или пароль, либо аккаунт не создан в Firebase Auth.');
      }
    } finally {
      setAuthLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setAuthError(null);
    setAuthLoading(true);
    try {
      await signInAdminWithGoogle();
    } catch {
      setAuthError('Не удалось выполнить вход через Google.');
    } finally {
      setAuthLoading(false);
    }
  };

  const resetEditor = () => {
    setEditingId(undefined);
    setEditingWasPublished(true);
    setTitle('');
    setSummary('');
    setContent('');
    setCategory('Набор');
    setImageUrl('');
    setPublished(true);
    setFormError(null);
  };

  const startEdit = (item: NewsArticle) => {
    setEditingId(item.id);
    setEditingWasPublished(item.published);
    setTitle(item.title);
    setSummary(item.summary);
    setContent(item.content);
    setCategory(item.category);
    setImageUrl(item.imageUrl || '');
    setPublished(item.published);
    setFormError(null);
    setFormSuccess(null);
  };

  const handleSaveNews = async (e: FormEvent) => {
    e.preventDefault();
    if (!user || !perms.canManageNews) return;
    setFormError(null);
    setFormSuccess(null);

    const validationErr = validateNewsInput({
      title,
      summary,
      content,
      category,
      imageUrl,
    });
    if (validationErr) {
      setFormError(validationErr);
      return;
    }

    setSaving(true);
    try {
      await saveNewsArticle(user, {
        id: editingId,
        wasPublished: editingWasPublished,
        title,
        summary,
        content,
        category,
        imageUrl,
        published,
      });
      setFormSuccess(editingId ? 'Новость обновлена.' : 'Новость сохранена.');
      resetEditor();
      await loadAdminData();
      onNewsMutated();
    } catch {
      setFormError('Ошибка записи в Firestore. Убедитесь, что у аккаунта есть права на новости.');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteNews = async (item: NewsArticle) => {
    if (!perms.canManageNews) return;
    try {
      await deleteNewsArticle(item.id, item.published);
      if (editingId === item.id) resetEditor();
      await loadAdminData();
      onNewsMutated();
    } catch {
      setDataError('Не удалось удалить новость.');
    }
  };

  const handleSeedStarterNews = async () => {
    if (!user || !perms.canManageNews) return;
    setSaving(true);
    setFormError(null);
    try {
      const starters: Array<{
        title: string;
        summary: string;
        content: string;
        category: NewsCategory;
      }> = [
        {
          title: 'Открыт основной набор на 2026/2027 учебный год',
          summary:
            'Приёмная комиссия Topex Texnikum принимает заявки на все 8 лицензированных направлений с обучением на узбекском и русском языках.',
          content:
            'С мая по сентябрь в Topex Texnikum проходит основной набор абитуриентов после 9 и 11 классов.\n\nВступительный экзамен проводится письменно по математике и родному языку. Результаты объявляются в течение 3 рабочих дней. Обучение длится 2 года, выпускники получают диплом государственного образца.',
          category: 'Набор',
        },
        {
          title: 'Приоритетная программа Германского техникума Topex',
          summary:
            'Усиленная практическая подготовка совместно с немецкими партнёрами THD Deggendorf, Bildungswerk, Klara Oppenheimer Schule и telc.',
          content:
            'На базе филиала в Юнусабаде (ул. Богишамол, 276) работает приоритетное направление «Германский техникум».\n\nСтуденты изучают профильные дисциплины по немецким стандартам и готовятся к международной языковой сертификации telc.',
          category: 'Партнёры',
        },
        {
          title: 'Подготовка к предметным олимпиадам для учащихся 10–11 классов',
          summary:
            'Более 50 преподавателей-практиков ведут очные занятия по математике, программированию и аналитике данных.',
          content:
            'В кампусах Чиланзар, Сергели и Юнусабад открыты дополнительные группы олимпиадной подготовки.\n\nДля иногородних студентов доступно общежитие стоимостью 1 000 000 сум в месяц.',
          category: 'Олимпиады',
        },
      ];

      for (const s of starters) {
        await saveNewsArticle(user, {
          ...s,
          imageUrl: '',
          published: true,
        });
      }
      setFormSuccess('Добавлены 3 стартовые новости.');
      await loadAdminData();
      onNewsMutated();
    } catch {
      setFormError('Не удалось добавить стартовые новости.');
    } finally {
      setSaving(false);
    }
  };

  const resetTeacherEditor = () => {
    setEditingTeacherId(undefined);
    setEditingTeacherWasPublished(true);
    setTeacherName('');
    setTeacherRole('');
    setTeacherDirectionId(DIRECTIONS[0].id);
    setTeacherExperience('5');
    setTeacherLanguage('ru-uz');
    setTeacherBio('');
    setTeacherEducation('');
    setTeacherSubjects('');
    setTeacherAchievements('');
    setTeacherPhotoUrl('');
    setTeacherDiplomaTitle('');
    setTeacherDiplomaUrl('');
    setTeacherDisplayOrder('10');
    setTeacherPublished(true);
    setTeacherFormError(null);
  };

  const startEditTeacher = (teacher: TeacherProfile) => {
    setEditingTeacherId(teacher.id);
    setEditingTeacherWasPublished(teacher.published);
    setTeacherName(teacher.fullName);
    setTeacherRole(teacher.roleTitle);
    setTeacherDirectionId(teacher.directionId);
    setTeacherExperience(String(teacher.experienceYears));
    setTeacherLanguage(teacher.teachingLanguage);
    setTeacherBio(teacher.bio);
    setTeacherEducation(teacher.education || '');
    setTeacherSubjects(teacher.subjects || '');
    setTeacherAchievements(teacher.achievements || '');
    setTeacherPhotoUrl(teacher.photoUrl || '');
    setTeacherDiplomaTitle(teacher.diplomaTitle || '');
    setTeacherDiplomaUrl(teacher.diplomaUrl || '');
    setTeacherDisplayOrder(String(teacher.displayOrder));
    setTeacherPublished(teacher.published);
    setTeacherFormError(null);
    setTeacherFormSuccess(null);
  };

  const handleSaveTeacher = async (e: FormEvent) => {
    e.preventDefault();
    if (!user || !perms.canManageTeachers) return;
    setTeacherFormError(null);
    setTeacherFormSuccess(null);

    const parsedExp = Number(teacherExperience);
    const validationErr = validateTeacherInput({
      fullName: teacherName,
      roleTitle: teacherRole,
      directionId: teacherDirectionId,
      experienceYears: parsedExp,
      teachingLanguage: teacherLanguage,
      bio: teacherBio,
      photoUrl: teacherPhotoUrl,
      diplomaTitle: teacherDiplomaTitle,
      diplomaUrl: teacherDiplomaUrl,
    });
    if (validationErr) {
      setTeacherFormError(validationErr);
      return;
    }

    setTeacherSaving(true);
    try {
      await saveTeacherProfile(user, {
        id: editingTeacherId,
        wasPublished: editingTeacherWasPublished,
        fullName: teacherName,
        roleTitle: teacherRole,
        directionId: teacherDirectionId,
        experienceYears: parsedExp,
        teachingLanguage: teacherLanguage,
        bio: teacherBio,
        education: teacherEducation,
        subjects: teacherSubjects,
        achievements: teacherAchievements,
        photoUrl: teacherPhotoUrl,
        diplomaTitle: teacherDiplomaTitle,
        diplomaUrl: teacherDiplomaUrl,
        displayOrder: Number(teacherDisplayOrder) || 10,
        published: teacherPublished,
      });
      setTeacherFormSuccess(
        editingTeacherId ? 'Профиль преподавателя обновлён.' : 'Преподаватель сохранён.'
      );
      resetTeacherEditor();
      await loadAdminData();
      onTeachersMutated?.();
    } catch {
      setTeacherFormError(
        'Ошибка записи в Firestore. Проверьте права доступа к разделу преподавателей.'
      );
    } finally {
      setTeacherSaving(false);
    }
  };

  const handleDeleteTeacher = async (teacher: TeacherProfile) => {
    if (!perms.canManageTeachers) return;
    try {
      await deleteTeacherProfile(teacher.id, teacher.published);
      if (editingTeacherId === teacher.id) resetTeacherEditor();
      await loadAdminData();
      onTeachersMutated?.();
    } catch {
      setDataError('Не удалось удалить профиль преподавателя.');
    }
  };

  const handleSeedStarterTeachers = async () => {
    if (!user || !perms.canManageTeachers) return;
    setTeacherSaving(true);
    setTeacherFormError(null);
    try {
      for (const t of DEFAULT_TEACHERS) {
        await saveTeacherProfile(user, {
          fullName: t.fullName,
          roleTitle: t.roleTitle,
          directionId: t.directionId,
          experienceYears: t.experienceYears,
          teachingLanguage: t.teachingLanguage,
          bio: t.bio,
          education: t.education ?? '',
          subjects: t.subjects ?? '',
          achievements: t.achievements ?? '',
          photoUrl: t.photoUrl ?? '',
          diplomaTitle: t.diplomaTitle ?? '',
          diplomaUrl: t.diplomaUrl ?? '',
          displayOrder: t.displayOrder,
          published: true,
        });
      }
      setTeacherFormSuccess('Добавлены 4 базовых профиля преподавателей.');
      await loadAdminData();
      onTeachersMutated?.();
    } catch {
      setTeacherFormError('Не удалось добавить стартовых преподавателей.');
    } finally {
      setTeacherSaving(false);
    }
  };

  const teacherOptions = useMemo(() => {
    const byId = new Map<string, TeacherProfile>();
    for (const t of teachersList) {
      byId.set(t.id, t);
    }
    for (const t of DEFAULT_TEACHERS) {
      if (!byId.has(t.id)) byId.set(t.id, t);
    }
    return Array.from(byId.values()).sort(
      (a, b) => a.displayOrder - b.displayOrder || a.fullName.localeCompare(b.fullName, 'ru')
    );
  }, [teachersList]);

  const resetCertEditor = () => {
    setEditingCertId(undefined);
    setEditingCertWasPublished(true);
    setCertType('student');
    setCertTitle('');
    setCertRecipientName('');
    setCertTeacherId('');
    setCertIssuer('');
    setCertIssueYear(String(new Date().getFullYear()));
    setCertDescription('');
    setCertImageUrl('');
    setCertPublished(true);
    setCertFormError(null);
  };

  const startEditCert = (cert: CertificateRecord) => {
    setEditingCertId(cert.id);
    setEditingCertWasPublished(cert.published);
    setCertType(cert.type);
    setCertTitle(cert.title);
    setCertRecipientName(cert.recipientName);
    setCertTeacherId(cert.teacherId || '');
    setCertIssuer(cert.issuer);
    setCertIssueYear(cert.issueYear);
    setCertDescription(cert.description || '');
    setCertImageUrl(cert.imageUrl || '');
    setCertPublished(cert.published);
    setCertFormError(null);
    setCertFormSuccess(null);
  };

  const handleSaveCertificate = async (e: FormEvent) => {
    e.preventDefault();
    if (!user || !perms.canManageTeachers) return;
    setCertFormError(null);
    setCertFormSuccess(null);

    const linkedTeacher =
      certType === 'teacher' && certTeacherId
        ? teacherOptions.find((t) => t.id === certTeacherId)
        : undefined;

    const resolvedRecipient =
      certRecipientName.trim() || (linkedTeacher ? linkedTeacher.fullName : '');

    const validationErr = validateCertificateInput({
      title: certTitle,
      recipientName: resolvedRecipient,
      type: certType,
      issuer: certIssuer,
      issueYear: certIssueYear,
      description: certDescription,
      imageUrl: certImageUrl,
    });
    if (validationErr) {
      setCertFormError(validationErr);
      return;
    }

    setCertSaving(true);
    try {
      await saveCertificate(user, {
        id: editingCertId,
        wasPublished: editingCertWasPublished,
        title: certTitle,
        recipientName: resolvedRecipient,
        type: certType,
        teacherId: certType === 'teacher' ? certTeacherId : '',
        teacherName: certType === 'teacher' ? linkedTeacher?.fullName || resolvedRecipient : '',
        issuer: certIssuer,
        issueYear: certIssueYear,
        description: certDescription,
        imageUrl: certImageUrl,
        published: certPublished,
      });
      setCertFormSuccess(editingCertId ? 'Сертификат обновлён.' : 'Сертификат добавлен.');
      resetCertEditor();
      await loadAdminData();
      onCertificatesMutated?.();
    } catch {
      setCertFormError('Ошибка записи в Firestore. Проверьте права доступа к разделу сертификатов.');
    } finally {
      setCertSaving(false);
    }
  };

  const handleDeleteCertificate = async (cert: CertificateRecord) => {
    if (!perms.canManageTeachers) return;
    try {
      await deleteCertificate(cert.id, cert.published);
      if (editingCertId === cert.id) resetCertEditor();
      await loadAdminData();
      onCertificatesMutated?.();
    } catch {
      setDataError('Не удалось удалить сертификат.');
    }
  };

  const handleSeedStarterCertificates = async () => {
    if (!user || !perms.canManageTeachers) return;
    setCertSaving(true);
    setCertFormError(null);
    try {
      for (const c of DEFAULT_CERTIFICATES) {
        await saveCertificate(user, {
          title: c.title,
          recipientName: c.recipientName,
          type: c.type,
          teacherId: c.teacherId ?? '',
          teacherName: c.teacherName ?? '',
          issuer: c.issuer,
          issueYear: c.issueYear,
          description: c.description ?? '',
          imageUrl: c.imageUrl ?? '',
          published: true,
        });
      }
      setCertFormSuccess(`Добавлены ${DEFAULT_CERTIFICATES.length} стартовых сертификатов.`);
      await loadAdminData();
      onCertificatesMutated?.();
    } catch {
      setCertFormError('Не удалось добавить стартовые сертификаты.');
    } finally {
      setCertSaving(false);
    }
  };

  const applyPreset = (preset: 'full' | 'news' | 'apps') => {
    if (preset === 'full') {
      setPermNews(true);
      setPermTeachers(true);
      setPermApps(true);
      setPermAdmins(true);
    } else if (preset === 'news') {
      setPermNews(true);
      setPermTeachers(true);
      setPermApps(false);
      setPermAdmins(false);
    } else {
      setPermNews(false);
      setPermTeachers(false);
      setPermApps(true);
      setPermAdmins(false);
    }
  };

  const handleSelectRoleForEdit = (role: AdminRoleRecord) => {
    setRoleEmail(role.email);
    setRoleNote(role.note || '');
    setPermNews(role.canManageNews);
    setPermTeachers(role.canManageTeachers);
    setPermApps(role.canManageApplications);
    setPermAdmins(role.canManageAdmins);
    setRoleError(null);
    setRoleSuccess(null);
  };

  const handleSaveRole = async (e: FormEvent) => {
    e.preventDefault();
    if (!user || !perms.canManageAdmins) return;
    setRoleError(null);
    setRoleSuccess(null);

    const normalized = roleEmail.trim().toLowerCase();
    if (!isValidAdminEmail(normalized)) {
      setRoleError('Укажите корректный email аккаунта из Firebase Authentication.');
      return;
    }
    if (!permNews && !permTeachers && !permApps && !permAdmins) {
      setRoleError('Выберите хотя бы одно разрешение для администратора.');
      return;
    }

    setRoleSaving(true);
    try {
      await saveAdminRole(user, {
        email: normalized,
        canManageNews: permNews,
        canManageTeachers: permTeachers,
        canManageApplications: permApps,
        canManageAdmins: permAdmins,
        note: roleNote,
      });

      const matchingReq = accessRequests.find((r) => r.email.toLowerCase() === normalized);
      if (matchingReq) {
        await dismissAccessRequest(matchingReq.uid);
      }

      setRoleSuccess(`Права для ${normalized} сохранены.`);
      setRoleEmail('');
      setRoleNote('');
      await loadAdminData();
    } catch (err) {
      setRoleError(err instanceof Error ? err.message : 'Не удалось сохранить права администратора.');
    } finally {
      setRoleSaving(false);
    }
  };

  const handleDeleteRole = async (email: string) => {
    if (!perms.canManageAdmins) return;
    try {
      await deleteAdminRole(email);
      await loadAdminData();
    } catch {
      setDataError('Не удалось отозвать права администратора.');
    }
  };

  const filteredNews = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return newsList;
    return newsList.filter(
      (n) =>
        n.title.toLowerCase().includes(q) ||
        n.category.toLowerCase().includes(q) ||
        n.summary.toLowerCase().includes(q)
    );
  }, [newsList, searchQuery]);

  const filteredTeachers = useMemo(() => {
    const q = teacherSearchQuery.trim().toLowerCase();
    if (!q) return teachersList;
    return teachersList.filter(
      (t) =>
        t.fullName.toLowerCase().includes(q) ||
        t.roleTitle.toLowerCase().includes(q) ||
        (t.diplomaTitle ?? '').toLowerCase().includes(q) ||
        (t.subjects ?? '').toLowerCase().includes(q)
    );
  }, [teachersList, teacherSearchQuery]);

  const filteredCertificates = useMemo(() => {
    const q = certSearchQuery.trim().toLowerCase();
    if (!q) return certificatesList;
    return certificatesList.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.recipientName.toLowerCase().includes(q) ||
        c.issuer.toLowerCase().includes(q) ||
        c.issueYear.toLowerCase().includes(q)
    );
  }, [certificatesList, certSearchQuery]);

  if (!authReady || permsLoading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center text-sm text-slate-500">
        {language === 'ru' ? 'Проверка авторизации и прав...' : 'Avtorizatsiya tekshirilmoqda...'}
      </div>
    );
  }

  // Not signed in
  if (!user) {
    return (
      <section className="mx-auto max-w-md px-4 py-16">
        <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
          <h1 className="font-display text-xl font-bold text-slate-950">
            Вход в панель управления
          </h1>
          <p className="mt-2 text-xs leading-relaxed text-slate-600">
            Главный администратор:{' '}
            <span className="font-mono-num font-medium text-slate-900">{ROOT_ADMIN_EMAIL}</span>.
            Также могут входить сотрудники, которым назначены права доступа.
          </p>

          <form onSubmit={handleEmailLogin} className="mt-6 space-y-4">
            <div>
              <label htmlFor="admin-email" className="block text-xs font-semibold text-slate-700">
                Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder={ROOT_ADMIN_EMAIL}
                className="mt-1 min-h-[42px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="admin-pass" className="block text-xs font-semibold text-slate-700">
                Пароль
              </label>
              <input
                id="admin-pass"
                type="password"
                required
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                className="mt-1 min-h-[42px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#1D4ED8] focus:outline-none"
              />
            </div>

            {authError && (
              <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-800">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={authLoading}
              className="min-h-[42px] w-full rounded-lg bg-[#1D4ED8] px-4 py-2 text-sm font-medium text-white hover:bg-[#1E40AF] disabled:opacity-60"
            >
              {authLoading ? 'Вход...' : 'Войти по Email'}
            </button>
          </form>

          <div className="my-5 flex items-center gap-3 text-xs text-slate-400">
            <span className="h-px flex-1 bg-slate-200" />
            <span>или</span>
            <span className="h-px flex-1 bg-slate-200" />
          </div>

          <button
            type="button"
            disabled={authLoading}
            onClick={handleGoogleLogin}
            className="min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50"
          >
            Войти через Google
          </button>
        </div>
      </section>
    );
  }

  // Signed in, but email not verified
  if (!user.emailVerified) {
    return (
      <section className="mx-auto max-w-lg px-4 py-16">
        <div className="rounded-xl border border-amber-200 bg-white p-6 sm:p-8">
          <h1 className="font-display text-xl font-bold text-slate-950">
            Требуется подтверждение email
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Для защиты базы данных Firestore требуется подтверждённый email{' '}
            <span className="font-mono-num font-medium text-slate-900">{user.email}</span>.
            Отправьте письмо подтверждения или войдите через Google (для Google-аккаунтов email
            подтверждается автоматически).
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={async () => {
                await resendVerificationEmail(user);
                setVerificationSent(true);
              }}
              className="min-h-[42px] rounded-lg bg-[#1D4ED8] px-4 py-2 text-sm font-medium text-white hover:bg-[#1E40AF]"
            >
              {verificationSent ? 'Письмо отправлено' : 'Отправить письмо подтверждения'}
            </button>
            <button
              type="button"
              onClick={handleGoogleLogin}
              className="min-h-[42px] rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50"
            >
              Войти через Google
            </button>
            <button
              type="button"
              onClick={() => void signOutAdmin()}
              className="min-h-[42px] rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
            >
              Выйти
            </button>
          </div>
        </div>
      </section>
    );
  }

  // Signed in & verified, but not assigned any admin role yet
  if (!hasAnyAdminAccess) {
    return (
      <section className="mx-auto max-w-lg px-4 py-16">
        <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex items-center gap-3 text-amber-700">
            <ShieldAlert className="h-6 w-6 shrink-0" />
            <h1 className="font-display text-xl font-bold text-slate-950">
              Доступ не назначен
            </h1>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Вы вошли как <span className="font-mono-num font-medium text-slate-900">{user.email}</span>,
            но главный администратор (<span className="font-mono-num">{ROOT_ADMIN_EMAIL}</span>) ещё
            не выдал вам права доступа.
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Нажмите кнопку ниже, чтобы ваш email появился в списке ожидания у администратора.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              disabled={accessRequestLoading || accessRequestSent}
              onClick={async () => {
                setAccessRequestLoading(true);
                try {
                  await submitAccessRequest(user);
                  setAccessRequestSent(true);
                } finally {
                  setAccessRequestLoading(false);
                }
              }}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#1D4ED8] px-4 py-2 text-sm font-medium text-white hover:bg-[#1E40AF] disabled:opacity-60"
            >
              <UserCheck className="h-4 w-4" />
              <span>
                {accessRequestSent
                  ? 'Запрос отправлен администратору'
                  : accessRequestLoading
                  ? 'Отправка...'
                  : 'Отправить запрос на доступ'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => void signOutAdmin()}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50"
            >
              <LogOut className="h-4 w-4" />
              <span>Выйти</span>
            </button>
          </div>
        </div>
      </section>
    );
  }

  // Authorized Admin Dashboard
  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="font-display text-2xl font-bold text-slate-950">
              Панель управления Topex Texnikum
            </h1>
            {perms.isRoot && (
              <span className="inline-flex items-center gap-1 rounded-md bg-[#1D4ED8]/10 px-2.5 py-1 text-xs font-semibold text-[#1D4ED8]">
                <ShieldCheck className="h-3.5 w-3.5" />
                Главный админ
              </span>
            )}
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Аккаунт: <span className="font-mono-num text-slate-800">{user.email}</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {perms.canManageNews && (
            <button
              type="button"
              onClick={() => setActiveTab('news')}
              className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-semibold ${
                activeTab === 'news'
                  ? 'bg-[#1D4ED8] text-white'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              Новости ({newsList.length})
            </button>
          )}
          {perms.canManageTeachers && (
            <>
              <button
                type="button"
                onClick={() => setActiveTab('teachers')}
                className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold ${
                  activeTab === 'teachers'
                    ? 'bg-[#1D4ED8] text-white'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <GraduationCap className="h-3.5 w-3.5" />
                <span>Преподаватели ({teachersList.length})</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('certificates')}
                className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold ${
                  activeTab === 'certificates'
                    ? 'bg-[#1D4ED8] text-white'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Award className="h-3.5 w-3.5" />
                <span>Сертификаты ({certificatesList.length})</span>
              </button>
            </>
          )}
          {perms.canManageApplications && (
            <button
              type="button"
              onClick={() => setActiveTab('applications')}
              className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-semibold ${
                activeTab === 'applications'
                  ? 'bg-[#1D4ED8] text-white'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              Заявки ({appsList.length})
            </button>
          )}
          {perms.canManageAdmins && (
            <button
              type="button"
              onClick={() => setActiveTab('admins')}
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold ${
                activeTab === 'admins'
                  ? 'bg-[#1D4ED8] text-white'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Users className="h-3.5 w-3.5" />
              <span>Администраторы ({adminRoles.length + 1})</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => void signOutAdmin()}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Выйти</span>
          </button>
        </div>
      </div>

      {dataError && (
        <div className="mt-6 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          {dataError}
        </div>
      )}

      {/* TAB 1: NEWS */}
      {activeTab === 'news' && perms.canManageNews && (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-bold text-slate-950">
                  {editingId ? 'Редактировать новость' : 'Новая публикация'}
                </h2>
                {editingId && (
                  <button
                    type="button"
                    onClick={resetEditor}
                    className="text-xs font-medium text-slate-500 hover:text-slate-900"
                  >
                    Отменить
                  </button>
                )}
              </div>

              <form onSubmit={handleSaveNews} className="mt-5 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Заголовок</label>
                  <input
                    type="text"
                    required
                    maxLength={BLUEPRINT_LIMITS.newsTitleMax}
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">Категория</label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value as NewsCategory)}
                      className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#1D4ED8] focus:outline-none"
                    >
                      {NEWS_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="flex items-end pb-2">
                    <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-800">
                      <input
                        type="checkbox"
                        checked={published}
                        onChange={(e) => setPublished(e.target.checked)}
                        className="h-4 w-4 rounded border-slate-300 text-[#1D4ED8]"
                      />
                      <span>Опубликовать сразу</span>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Краткий анонс (10–400 символов)
                  </label>
                  <textarea
                    rows={2}
                    required
                    maxLength={BLUEPRINT_LIMITS.newsSummaryMax}
                    value={summary}
                    onChange={(e) => setSummary(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Полный текст (без HTML)
                  </label>
                  <textarea
                    rows={5}
                    required
                    maxLength={BLUEPRINT_LIMITS.newsContentMax}
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    URL обложки (только https://, опционально)
                  </label>
                  <input
                    type="url"
                    maxLength={BLUEPRINT_LIMITS.newsImageUrlMax}
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="https://..."
                    className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>

                {formError && (
                  <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-800">
                    {formError}
                  </div>
                )}

                {formSuccess && (
                  <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-800">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>{formSuccess}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg bg-[#1D4ED8] px-4 py-2 text-sm font-medium text-white hover:bg-[#1E40AF] disabled:opacity-60"
                >
                  <Plus className="h-4 w-4" />
                  <span>{saving ? 'Сохранение...' : editingId ? 'Сохранить изменения' : 'Сохранить новость'}</span>
                </button>
              </form>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="relative min-w-[220px] flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Поиск по заголовку или категории..."
                  className="min-h-[40px] w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 text-sm focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>

              {newsList.length === 0 && !dataLoading && (
                <button
                  type="button"
                  disabled={saving}
                  onClick={handleSeedStarterNews}
                  className="min-h-[40px] rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-800 hover:bg-slate-50"
                >
                  Добавить 3 стартовые новости
                </button>
              )}
            </div>

            {dataLoading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-24 animate-pulse rounded-xl bg-slate-100" />
                ))}
              </div>
            ) : filteredNews.length === 0 ? (
              <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
                Список новостей пуст.
              </div>
            ) : (
              <div className="space-y-3">
                {filteredNews.map((item) => (
                  <div
                    key={`${item.published ? 'pub' : 'draft'}_${item.id}`}
                    className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <span className="font-medium text-[#1D4ED8]">{item.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className={item.published ? 'text-emerald-700' : 'text-amber-700'}>
                          {item.published ? 'Опубликовано' : 'Черновик'}
                        </span>
                      </div>
                      <h3 className="font-display mt-1 truncate text-base font-bold text-slate-950">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 line-clamp-1 text-xs text-slate-600">{item.summary}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() => startEdit(item)}
                        className="inline-flex h-9 items-center gap-1 rounded-lg border border-slate-200 px-3 text-xs font-medium text-slate-700 hover:bg-slate-50"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                        <span>Изменить</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleDeleteNews(item)}
                        className="inline-flex h-9 items-center gap-1 rounded-lg border border-red-200 px-3 text-xs font-medium text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Удалить</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB: TEACHERS & DIPLOMAS */}
      {activeTab === 'teachers' && perms.canManageTeachers && (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-bold text-slate-950">
                  {editingTeacherId ? 'Редактировать преподавателя' : 'Добавить преподавателя'}
                </h2>
                {editingTeacherId && (
                  <button
                    type="button"
                    onClick={resetTeacherEditor}
                    className="text-xs font-medium text-slate-500 hover:text-slate-900"
                  >
                    Отменить
                  </button>
                )}
              </div>

              <form onSubmit={handleSaveTeacher} className="mt-5 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    ФИО преподавателя
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={BLUEPRINT_LIMITS.teacherNameMax}
                    value={teacherName}
                    onChange={(e) => setTeacherName(e.target.value)}
                    placeholder="Например: Тимур Рахимов"
                    className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Должность и профиль
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={BLUEPRINT_LIMITS.teacherRoleMax}
                    value={teacherRole}
                    onChange={(e) => setTeacherRole(e.target.value)}
                    placeholder="Преподаватель программирования · Senior Backend"
                    className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Направление
                    </label>
                    <select
                      value={teacherDirectionId}
                      onChange={(e) => setTeacherDirectionId(e.target.value)}
                      className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#1D4ED8] focus:outline-none"
                    >
                      {DIRECTIONS.map((dir) => (
                        <option key={dir.id} value={dir.id}>
                          {dir.title.ru}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Язык преподавания
                    </label>
                    <select
                      value={teacherLanguage}
                      onChange={(e) =>
                        setTeacherLanguage(e.target.value as 'ru' | 'uz' | 'de' | 'ru-uz')
                      }
                      className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#1D4ED8] focus:outline-none"
                    >
                      <option value="ru-uz">RU / UZ</option>
                      <option value="ru">Русский (RU)</option>
                      <option value="uz">O‘zbek (UZ)</option>
                      <option value="de">Deutsch (DE)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">Стаж (лет)</label>
                    <input
                      type="number"
                      min={0}
                      max={60}
                      required
                      value={teacherExperience}
                      onChange={(e) => setTeacherExperience(e.target.value)}
                      className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#1D4ED8] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">Порядок</label>
                    <input
                      type="number"
                      min={0}
                      max={999}
                      value={teacherDisplayOrder}
                      onChange={(e) => setTeacherDisplayOrder(e.target.value)}
                      className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#1D4ED8] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Подробная биография (до {BLUEPRINT_LIMITS.teacherBioMax} символов)
                  </label>
                  <textarea
                    rows={4}
                    required
                    maxLength={BLUEPRINT_LIMITS.teacherBioMax}
                    value={teacherBio}
                    onChange={(e) => setTeacherBio(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Образование и степень (опционально)
                  </label>
                  <input
                    type="text"
                    maxLength={BLUEPRINT_LIMITS.teacherEducationMax}
                    value={teacherEducation}
                    onChange={(e) => setTeacherEducation(e.target.value)}
                    placeholder="Например: ТУИТ, магистр программной инженерии"
                    className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Преподаваемые дисциплины (через запятую, опционально)
                  </label>
                  <input
                    type="text"
                    maxLength={BLUEPRINT_LIMITS.teacherSubjectsMax}
                    value={teacherSubjects}
                    onChange={(e) => setTeacherSubjects(e.target.value)}
                    placeholder="Python, Алгоритмы и структуры данных, SQL, Веб-разработка"
                    className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Ключевые достижения (по строкам, опционально)
                  </label>
                  <textarea
                    rows={3}
                    maxLength={BLUEPRINT_LIMITS.teacherAchievementsMax}
                    value={teacherAchievements}
                    onChange={(e) => setTeacherAchievements(e.target.value)}
                    placeholder="Подготовил призёров олимпиад · Автор практикума по backend-разработке"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    URL фото (https://, опционально)
                  </label>
                  <input
                    type="url"
                    maxLength={BLUEPRINT_LIMITS.newsImageUrlMax}
                    value={teacherPhotoUrl}
                    onChange={(e) => setTeacherPhotoUrl(e.target.value)}
                    placeholder="https://..."
                    className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Подтверждённый диплом / сертификат
                  </label>
                  <input
                    type="text"
                    maxLength={BLUEPRINT_LIMITS.teacherDiplomaTitleMax}
                    value={teacherDiplomaTitle}
                    onChange={(e) => setTeacherDiplomaTitle(e.target.value)}
                    placeholder="Например: ТУИТ, магистр ИТ · IELTS 7.5"
                    className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    URL скана диплома (https://, опционально)
                  </label>
                  <input
                    type="url"
                    maxLength={BLUEPRINT_LIMITS.newsImageUrlMax}
                    value={teacherDiplomaUrl}
                    onChange={(e) => setTeacherDiplomaUrl(e.target.value)}
                    placeholder="https://..."
                    className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>

                <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-800">
                  <input
                    type="checkbox"
                    checked={teacherPublished}
                    onChange={(e) => setTeacherPublished(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-[#1D4ED8]"
                  />
                  <span>Показывать на сайте сразу</span>
                </label>

                {teacherFormError && (
                  <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-800">
                    {teacherFormError}
                  </div>
                )}

                {teacherFormSuccess && (
                  <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-800">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>{teacherFormSuccess}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={teacherSaving}
                  className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg bg-[#1D4ED8] px-4 py-2 text-sm font-medium text-white hover:bg-[#1E40AF] disabled:opacity-60"
                >
                  <Plus className="h-4 w-4" />
                  <span>
                    {teacherSaving
                      ? 'Сохранение...'
                      : editingTeacherId
                      ? 'Обновить профиль'
                      : 'Добавить преподавателя'}
                  </span>
                </button>
              </form>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="relative min-w-[220px] flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={teacherSearchQuery}
                  onChange={(e) => setTeacherSearchQuery(e.target.value)}
                  placeholder="Поиск по ФИО, специализации или диплому..."
                  className="min-h-[40px] w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 text-sm focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>

              {teachersList.length === 0 && !dataLoading && (
                <button
                  type="button"
                  disabled={teacherSaving}
                  onClick={handleSeedStarterTeachers}
                  className="min-h-[40px] rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-800 hover:bg-slate-50"
                >
                  Добавить 4 стартовых преподавателей
                </button>
              )}
            </div>

            {dataLoading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-24 animate-pulse rounded-xl bg-slate-100" />
                ))}
              </div>
            ) : filteredTeachers.length === 0 ? (
              <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
                Профилей преподавателей в базе пока нет — на сайте отображаются 4 базовых профиля.
              </div>
            ) : (
              <div className="space-y-3">
                {filteredTeachers.map((teacher) => (
                  <div
                    key={`${teacher.published ? 'pub' : 'draft'}_${teacher.id}`}
                    className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span className="font-mono-num font-semibold text-[#1D4ED8]">
                          #{teacher.displayOrder}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>Стаж {teacher.experienceYears} лет</span>
                        <span aria-hidden="true">·</span>
                        <span className={teacher.published ? 'text-emerald-700' : 'text-amber-700'}>
                          {teacher.published ? 'На сайте' : 'Черновик'}
                        </span>
                      </div>
                      <h3 className="font-display mt-1 truncate text-base font-bold text-slate-950">
                        {teacher.fullName}
                      </h3>
                      <p className="mt-0.5 line-clamp-1 text-xs text-slate-600">{teacher.roleTitle}</p>
                      {teacher.diplomaTitle && (
                        <p className="mt-1 line-clamp-1 text-[11px] font-medium text-slate-500">
                          Диплом: {teacher.diplomaTitle}
                        </p>
                      )}
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() => startEditTeacher(teacher)}
                        className="inline-flex h-9 items-center gap-1 rounded-lg border border-slate-200 px-3 text-xs font-medium text-slate-700 hover:bg-slate-50"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                        <span>Изменить</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleDeleteTeacher(teacher)}
                        className="inline-flex h-9 items-center gap-1 rounded-lg border border-red-200 px-3 text-xs font-medium text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Удалить</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB: CERTIFICATES (STUDENTS & TEACHERS) */}
      {activeTab === 'certificates' && perms.canManageTeachers && (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-bold text-slate-950">
                  {editingCertId ? 'Редактировать сертификат' : 'Добавить сертификат'}
                </h2>
                {editingCertId && (
                  <button
                    type="button"
                    onClick={resetCertEditor}
                    className="text-xs font-medium text-slate-500 hover:text-slate-900"
                  >
                    Отменить
                  </button>
                )}
              </div>

              <form onSubmit={handleSaveCertificate} className="mt-5 space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Тип сертификата
                    </label>
                    <select
                      value={certType}
                      onChange={(e) => {
                        const next = e.target.value as CertificateType;
                        setCertType(next);
                        if (next !== 'teacher') setCertTeacherId('');
                      }}
                      className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#1D4ED8] focus:outline-none"
                    >
                      <option value="student">Ученик</option>
                      <option value="teacher">Преподаватель</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">Год выдачи</label>
                    <input
                      type="text"
                      required
                      maxLength={BLUEPRINT_LIMITS.certYearMax}
                      value={certIssueYear}
                      onChange={(e) => setCertIssueYear(e.target.value)}
                      placeholder="2025"
                      className="font-mono-num mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#1D4ED8] focus:outline-none"
                    />
                  </div>
                </div>

                {certType === 'teacher' && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Привязать к преподавателю (опционально)
                    </label>
                    <select
                      value={certTeacherId}
                      onChange={(e) => {
                        const nextId = e.target.value;
                        setCertTeacherId(nextId);
                        const match = teacherOptions.find((t) => t.id === nextId);
                        if (match) {
                          setCertRecipientName(match.fullName);
                        }
                      }}
                      className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#1D4ED8] focus:outline-none"
                    >
                      <option value="">Без привязки к профилю</option>
                      {teacherOptions.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.fullName} — {t.roleTitle}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Название сертификата
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={BLUEPRINT_LIMITS.certTitleMax}
                    value={certTitle}
                    onChange={(e) => setCertTitle(e.target.value)}
                    placeholder="Например: Сертификат telc Deutsch B2"
                    className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Получатель (ФИО ученика или преподавателя)
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={BLUEPRINT_LIMITS.certRecipientMax}
                    value={certRecipientName}
                    onChange={(e) => setCertRecipientName(e.target.value)}
                    placeholder="Например: Мадина Каримова"
                    className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Кем выдан (организация)
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={BLUEPRINT_LIMITS.certIssuerMax}
                    value={certIssuer}
                    onChange={(e) => setCertIssuer(e.target.value)}
                    placeholder="Например: telc gGmbH / School 21 / Hilton Tashkent"
                    className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Краткое описание (опционально)
                  </label>
                  <textarea
                    rows={2}
                    maxLength={BLUEPRINT_LIMITS.certDescriptionMax}
                    value={certDescription}
                    onChange={(e) => setCertDescription(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    URL скана или фото сертификата (https://, опционально)
                  </label>
                  <input
                    type="url"
                    maxLength={BLUEPRINT_LIMITS.newsImageUrlMax}
                    value={certImageUrl}
                    onChange={(e) => setCertImageUrl(e.target.value)}
                    placeholder="https://..."
                    className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>

                <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-800">
                  <input
                    type="checkbox"
                    checked={certPublished}
                    onChange={(e) => setCertPublished(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-[#1D4ED8]"
                  />
                  <span>Показывать на сайте сразу</span>
                </label>

                {certFormError && (
                  <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-800">
                    {certFormError}
                  </div>
                )}

                {certFormSuccess && (
                  <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-800">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>{certFormSuccess}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={certSaving}
                  className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg bg-[#1D4ED8] px-4 py-2 text-sm font-medium text-white hover:bg-[#1E40AF] disabled:opacity-60"
                >
                  <Plus className="h-4 w-4" />
                  <span>
                    {certSaving
                      ? 'Сохранение...'
                      : editingCertId
                      ? 'Обновить сертификат'
                      : 'Добавить сертификат'}
                  </span>
                </button>
              </form>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="relative min-w-[220px] flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={certSearchQuery}
                  onChange={(e) => setCertSearchQuery(e.target.value)}
                  placeholder="Поиск по названию, получателю, организации или году..."
                  className="min-h-[40px] w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 text-sm focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>

              {certificatesList.length === 0 && !dataLoading && (
                <button
                  type="button"
                  disabled={certSaving}
                  onClick={handleSeedStarterCertificates}
                  className="min-h-[40px] rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-800 hover:bg-slate-50"
                >
                  Добавить {DEFAULT_CERTIFICATES.length} стартовых сертификатов
                </button>
              )}
            </div>

            {dataLoading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-24 animate-pulse rounded-xl bg-slate-100" />
                ))}
              </div>
            ) : filteredCertificates.length === 0 ? (
              <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
                Сертификатов в базе пока нет — на сайте отображаются стартовые примеры.
              </div>
            ) : (
              <div className="space-y-3">
                {filteredCertificates.map((cert) => (
                  <div
                    key={`${cert.published ? 'pub' : 'draft'}_${cert.id}`}
                    className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span
                          className={`font-semibold ${
                            cert.type === 'teacher' ? 'text-[#1D4ED8]' : 'text-emerald-700'
                          }`}
                        >
                          {cert.type === 'teacher' ? 'Преподаватель' : 'Ученик'}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-num">{cert.issueYear}</span>
                        <span aria-hidden="true">·</span>
                        <span className={cert.published ? 'text-emerald-700' : 'text-amber-700'}>
                          {cert.published ? 'На сайте' : 'Черновик'}
                        </span>
                      </div>
                      <h3 className="font-display mt-1 truncate text-base font-bold text-slate-950">
                        {cert.title}
                      </h3>
                      <p className="mt-0.5 line-clamp-1 text-xs text-slate-600">
                        {cert.recipientName} · {cert.issuer}
                      </p>
                      {cert.type === 'teacher' && cert.teacherName && (
                        <p className="mt-1 line-clamp-1 text-[11px] font-medium text-slate-500">
                          Привязан к профилю: {cert.teacherName}
                        </p>
                      )}
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() => startEditCert(cert)}
                        className="inline-flex h-9 items-center gap-1 rounded-lg border border-slate-200 px-3 text-xs font-medium text-slate-700 hover:bg-slate-50"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                        <span>Изменить</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleDeleteCertificate(cert)}
                        className="inline-flex h-9 items-center gap-1 rounded-lg border border-red-200 px-3 text-xs font-medium text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Удалить</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: APPLICATIONS */}
      {activeTab === 'applications' && perms.canManageApplications && (
        <div className="mt-8">
          {appsList.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
              Заявок пока нет.
            </div>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                  <tr>
                    <th className="px-4 py-3">Абитуриент</th>
                    <th className="px-4 py-3">Телефон</th>
                    <th className="px-4 py-3">Направление</th>
                    <th className="px-4 py-3">Филиал / Язык</th>
                    <th className="px-4 py-3">Статус</th>
                    <th className="px-4 py-3 text-right">Действия</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {appsList.map((app) => {
                    const dir = DIRECTIONS.find((d) => d.id === app.directionId);
                    const branch = BRANCHES.find((b) => b.id === app.branchId);
                    return (
                      <tr key={app.id} className="hover:bg-slate-50">
                        <td className="px-4 py-3 font-medium text-slate-900">{app.fullName}</td>
                        <td className="font-mono-num px-4 py-3 text-slate-700">{app.phone}</td>
                        <td className="px-4 py-3 text-slate-700">
                          {dir ? dir.title.ru : app.directionId}
                        </td>
                        <td className="px-4 py-3 text-xs text-slate-600">
                          {branch ? branch.name.ru : app.branchId} · {app.studyLanguage.toUpperCase()}
                        </td>
                        <td className="px-4 py-3">
                          <select
                            value={app.status}
                            onChange={async (e) => {
                              const nextStatus = e.target.value as AdmissionApplication['status'];
                              await updateApplicationStatus(app.id, nextStatus);
                              await loadAdminData();
                            }}
                            className="rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium"
                          >
                            <option value="new">Новая</option>
                            <option value="contacted">Связались</option>
                            <option value="enrolled">Зачислен</option>
                          </select>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button
                            type="button"
                            onClick={async () => {
                              await deleteApplication(app.id);
                              await loadAdminData();
                            }}
                            className="inline-flex h-8 items-center rounded-md px-2 text-xs text-red-600 hover:bg-red-50"
                          >
                            Удалить
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: ADMINS & PERMISSIONS */}
      {activeTab === 'admins' && perms.canManageAdmins && (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Assign / Edit Role Form */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-2">
                <UserPlus className="h-5 w-5 text-[#1D4ED8]" />
                <h2 className="font-display text-lg font-bold text-slate-950">
                  Назначить администратора
                </h2>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                Укажите email пользователя, добавленного в Firebase Authentication, и выберите его
                уровень доступа.
              </p>

              {/* Quick pick from known Auth emails & pending requests */}
              <div className="mt-4">
                <span className="block text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                  Быстрый выбор аккаунта
                </span>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {KNOWN_STAFF_EMAILS.map((staffEmail) => (
                    <button
                      key={staffEmail}
                      type="button"
                      onClick={() => {
                        setRoleEmail(staffEmail);
                        const existingRole = adminRoles.find((r) => r.email === staffEmail);
                        if (existingRole) {
                          handleSelectRoleForEdit(existingRole);
                        }
                      }}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-[#1D4ED8]/40 hover:bg-[#1D4ED8]/5 hover:text-[#1D4ED8]"
                    >
                      {staffEmail}
                    </button>
                  ))}
                  {accessRequests.map((req) => (
                    <button
                      key={req.uid}
                      type="button"
                      onClick={() => setRoleEmail(req.email)}
                      className="rounded-md border border-amber-300 bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-900 hover:bg-amber-100"
                    >
                      {req.email} (запрос)
                    </button>
                  ))}
                </div>
              </div>

              <form onSubmit={handleSaveRole} className="mt-5 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Email из Firebase Authentication
                  </label>
                  <input
                    type="email"
                    required
                    value={roleEmail}
                    onChange={(e) => setRoleEmail(e.target.value)}
                    placeholder="user@topex.uz"
                    className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Должность или заметка (опционально)
                  </label>
                  <input
                    type="text"
                    maxLength={BLUEPRINT_LIMITS.roleNoteMax}
                    value={roleNote}
                    onChange={(e) => setRoleNote(e.target.value)}
                    placeholder="Например: Приёмная комиссия / Редактор"
                    className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#1D4ED8] focus:outline-none"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-700">Разрешения</span>
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => applyPreset('full')}
                        className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700 hover:bg-slate-200"
                      >
                        Полный доступ
                      </button>
                      <button
                        type="button"
                        onClick={() => applyPreset('news')}
                        className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700 hover:bg-slate-200"
                      >
                        Только новости
                      </button>
                      <button
                        type="button"
                        onClick={() => applyPreset('apps')}
                        className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700 hover:bg-slate-200"
                      >
                        Только заявки
                      </button>
                    </div>
                  </div>

                  <div className="mt-2.5 space-y-2.5 rounded-lg border border-slate-200 bg-slate-50/70 p-3.5">
                    <label className="flex cursor-pointer items-start gap-2.5 text-xs">
                      <input
                        type="checkbox"
                        checked={permNews}
                        onChange={(e) => setPermNews(e.target.checked)}
                        className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#1D4ED8]"
                      />
                      <span>
                        <strong className="block text-slate-900">Доступ к новостям</strong>
                        <span className="text-slate-500">
                          Публикация, редактирование, черновики и удаление новостей
                        </span>
                      </span>
                    </label>

                    <label className="flex cursor-pointer items-start gap-2.5 text-xs">
                      <input
                        type="checkbox"
                        checked={permTeachers}
                        onChange={(e) => setPermTeachers(e.target.checked)}
                        className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#1D4ED8]"
                      />
                      <span>
                        <strong className="block text-slate-900">
                          Доступ к преподавателям, дипломам и сертификатам
                        </strong>
                        <span className="text-slate-500">
                          Добавление, редактирование профилей, дипломов и сертификатов
                        </span>
                      </span>
                    </label>

                    <label className="flex cursor-pointer items-start gap-2.5 text-xs">
                      <input
                        type="checkbox"
                        checked={permApps}
                        onChange={(e) => setPermApps(e.target.checked)}
                        className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#1D4ED8]"
                      />
                      <span>
                        <strong className="block text-slate-900">Доступ к заявкам</strong>
                        <span className="text-slate-500">
                          Просмотр заявок абитуриентов, смена статусов и удаление
                        </span>
                      </span>
                    </label>

                    <label className="flex cursor-pointer items-start gap-2.5 border-t border-slate-200 pt-2.5 text-xs">
                      <input
                        type="checkbox"
                        checked={permAdmins}
                        onChange={(e) => setPermAdmins(e.target.checked)}
                        className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#1D4ED8]"
                      />
                      <span>
                        <strong className="flex items-center gap-1 text-slate-900">
                          <KeyRound className="h-3.5 w-3.5 text-amber-600" />
                          Доступ к назначению админов
                        </strong>
                        <span className="text-slate-500">
                          Может добавлять новых админов и менять их права (кроме главного админа)
                        </span>
                      </span>
                    </label>
                  </div>
                </div>

                {roleError && (
                  <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-800">
                    {roleError}
                  </div>
                )}

                {roleSuccess && (
                  <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-800">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>{roleSuccess}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={roleSaving}
                  className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg bg-[#1D4ED8] px-4 py-2 text-sm font-medium text-white hover:bg-[#1E40AF] disabled:opacity-60"
                >
                  <ShieldCheck className="h-4 w-4" />
                  <span>{roleSaving ? 'Сохранение...' : 'Сохранить права доступа'}</span>
                </button>
              </form>
            </div>
          </div>

          {/* Active Admins & Pending Requests */}
          <div className="space-y-6 lg:col-span-7">
            {/* Pending access requests */}
            {accessRequests.length > 0 && (
              <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-5">
                <h3 className="font-display text-sm font-bold text-slate-950">
                  Ожидают назначения прав ({accessRequests.length})
                </h3>
                <div className="mt-3 space-y-2">
                  {accessRequests.map((req) => (
                    <div
                      key={req.uid}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-amber-200 bg-white px-3.5 py-2.5 text-xs"
                    >
                      <span className="font-mono-num font-medium text-slate-900">{req.email}</span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setRoleEmail(req.email)}
                          className="rounded-md bg-[#1D4ED8] px-3 py-1.5 font-medium text-white hover:bg-[#1E40AF]"
                        >
                          Назначить права
                        </button>
                        <button
                          type="button"
                          onClick={async () => {
                            await dismissAccessRequest(req.uid);
                            await loadAdminData();
                          }}
                          className="rounded-md border border-slate-200 px-2.5 py-1.5 text-slate-600 hover:bg-slate-50"
                        >
                          Скрыть
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Root Super Admin Card */}
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono-num text-sm font-bold text-slate-950">
                      {ROOT_ADMIN_EMAIL}
                    </span>
                    <span className="rounded bg-[#1D4ED8]/10 px-2 py-0.5 text-[11px] font-semibold text-[#1D4ED8]">
                      Главный супер-админ
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-500">
                    Неизменяемый полный доступ ко всем разделам и управлению правами.
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 text-[11px] font-medium">
                  <span className="rounded bg-emerald-50 px-2 py-1 text-emerald-800">Новости</span>
                  <span className="rounded bg-emerald-50 px-2 py-1 text-emerald-800">Преподаватели</span>
                  <span className="rounded bg-emerald-50 px-2 py-1 text-emerald-800">Сертификаты</span>
                  <span className="rounded bg-emerald-50 px-2 py-1 text-emerald-800">Заявки</span>
                  <span className="rounded bg-emerald-50 px-2 py-1 text-emerald-800">Админы</span>
                </div>
              </div>
            </div>

            {/* Delegated Admins List */}
            <div className="space-y-3">
              <h3 className="font-display text-sm font-bold text-slate-950">
                Назначенные администраторы ({adminRoles.length})
              </h3>
              {adminRoles.length === 0 ? (
                <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
                  Пока нет назначенных сотрудников. Выберите email слева, чтобы выдать права.
                </div>
              ) : (
                adminRoles.map((role) => (
                  <div
                    key={role.email}
                    className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono-num text-sm font-semibold text-slate-950">
                          {role.email}
                        </span>
                        {role.note && (
                          <span className="text-xs text-slate-500">· {role.note}</span>
                        )}
                      </div>
                      <div className="mt-2 flex flex-wrap gap-1.5 text-[11px] font-medium">
                        {role.canManageNews && (
                          <span className="rounded bg-blue-50 px-2 py-0.5 text-blue-800">
                            Новости
                          </span>
                        )}
                        {role.canManageTeachers && (
                          <span className="rounded bg-indigo-50 px-2 py-0.5 text-indigo-800">
                            Преподаватели
                          </span>
                        )}
                        {role.canManageApplications && (
                          <span className="rounded bg-emerald-50 px-2 py-0.5 text-emerald-800">
                            Заявки
                          </span>
                        )}
                        {role.canManageAdmins && (
                          <span className="rounded bg-amber-50 px-2 py-0.5 text-amber-800">
                            Назначение админов
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleSelectRoleForEdit(role)}
                        className="inline-flex h-9 items-center gap-1 rounded-lg border border-slate-200 px-3 text-xs font-medium text-slate-700 hover:bg-slate-50"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                        <span>Права</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleDeleteRole(role.email)}
                        className="inline-flex h-9 items-center gap-1 rounded-lg border border-red-200 px-3 text-xs font-medium text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Отозвать</span>
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
