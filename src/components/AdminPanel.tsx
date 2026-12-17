import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  AlertCircle,
  CheckCircle2,
  Edit3,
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
  deleteNewsArticle,
  dismissAccessRequest,
  fetchAccessRequests,
  fetchAdminDrafts,
  fetchAdminRoles,
  fetchApplications,
  fetchMyAdminPermissions,
  fetchPublishedNews,
  resendVerificationEmail,
  saveAdminRole,
  saveNewsArticle,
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
  validateNewsInput,
} from '@/src/security/validation';
import { BRANCHES, DIRECTIONS } from '@/src/data/topexData';
import type {
  AdminAccessRequestRecord,
  AdminPermissions,
  AdminRoleRecord,
  AdmissionApplication,
  Language,
  NewsArticle,
  NewsCategory,
} from '@/src/types';

interface AdminPanelProps {
  language: Language;
  onNewsMutated: () => void;
}

const EMPTY_PERMS: AdminPermissions = {
  isRoot: false,
  canManageNews: false,
  canManageApplications: false,
  canManageAdmins: false,
};

export function AdminPanel({ language, onNewsMutated }: AdminPanelProps) {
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

  const [activeTab, setActiveTab] = useState<'news' | 'applications' | 'admins'>('news');
  const [newsList, setNewsList] = useState<NewsArticle[]>([]);
  const [appsList, setAppsList] = useState<AdmissionApplication[]>([]);
  const [adminRoles, setAdminRoles] = useState<AdminRoleRecord[]>([]);
  const [accessRequests, setAccessRequests] = useState<AdminAccessRequestRecord[]>([]);
  const [dataLoading, setDataLoading] = useState(false);
  const [dataError, setDataError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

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

  // Admin Role Assignment form state
  const [roleEmail, setRoleEmail] = useState('');
  const [roleNote, setRoleNote] = useState('');
  const [permNews, setPermNews] = useState(true);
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
    perms.isRoot || perms.canManageNews || perms.canManageApplications || perms.canManageAdmins;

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
        setActiveTab((prev) => (prev === 'applications' && resolved.canManageApplications ? prev : prev === 'admins' && resolved.canManageAdmins ? prev : 'news'));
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
      const [publishedItems, draftItems, apps, roles, requests] = await Promise.all([
        perms.canManageNews ? fetchPublishedNews(50) : Promise.resolve([]),
        perms.canManageNews ? fetchAdminDrafts() : Promise.resolve([]),
        perms.canManageApplications ? fetchApplications() : Promise.resolve([]),
        perms.canManageAdmins ? fetchAdminRoles() : Promise.resolve([]),
        perms.canManageAdmins ? fetchAccessRequests() : Promise.resolve([]),
      ]);

      const combined = [...draftItems, ...publishedItems]
        .sort((a, b) => b.createdAtMs - a.createdAtMs)
        .slice(0, 50);
      setNewsList(combined);
      setAppsList(apps);
      setAdminRoles(roles);
      setAccessRequests(requests);
    } catch {
      setDataError('Не удалось загрузить данные из Firestore. Проверьте права доступа и сеть.');
    } finally {
      setDataLoading(false);
    }
  }, [hasAnyAdminAccess, perms.canManageAdmins, perms.canManageApplications, perms.canManageNews]);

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

  const applyPreset = (preset: 'full' | 'news' | 'apps') => {
    if (preset === 'full') {
      setPermNews(true);
      setPermApps(true);
      setPermAdmins(true);
    } else if (preset === 'news') {
      setPermNews(true);
      setPermApps(false);
      setPermAdmins(false);
    } else {
      setPermNews(false);
      setPermApps(true);
      setPermAdmins(false);
    }
  };

  const handleSelectRoleForEdit = (role: AdminRoleRecord) => {
    setRoleEmail(role.email);
    setRoleNote(role.note || '');
    setPermNews(role.canManageNews);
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
    if (!permNews && !permApps && !permAdmins) {
      setRoleError('Выберите хотя бы одно разрешение для администратора.');
      return;
    }

    setRoleSaving(true);
    try {
      await saveAdminRole(user, {
        email: normalized,
        canManageNews: permNews,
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
                            Доступ к новостям
                          </span>
                        )}
                        {role.canManageApplications && (
                          <span className="rounded bg-emerald-50 px-2 py-0.5 text-emerald-800">
                            Доступ к заявкам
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
