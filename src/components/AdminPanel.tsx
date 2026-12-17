import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  AlertCircle,
  CheckCircle2,
  Edit3,
  LogOut,
  Plus,
  Search,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import {
  auth,
  deleteApplication,
  deleteNewsArticle,
  fetchAdminDrafts,
  fetchApplications,
  fetchPublishedNews,
  resendVerificationEmail,
  saveNewsArticle,
  signInAdminWithEmail,
  signInAdminWithGoogle,
  signOutAdmin,
  updateApplicationStatus,
} from '@/src/services/firebase';
import {
  ALLOWED_ADMIN_EMAILS,
  BLUEPRINT_LIMITS,
  isAllowedAdminEmail,
  NEWS_CATEGORIES,
  validateNewsInput,
} from '@/src/security/validation';
import { BRANCHES, DIRECTIONS } from '@/src/data/topexData';
import type { AdmissionApplication, Language, NewsArticle, NewsCategory } from '@/src/types';

interface AdminPanelProps {
  language: Language;
  onNewsMutated: () => void;
}

export function AdminPanel({ language, onNewsMutated }: AdminPanelProps) {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);
  const [verificationSent, setVerificationSent] = useState(false);

  const [activeTab, setActiveTab] = useState<'news' | 'applications'>('news');
  const [newsList, setNewsList] = useState<NewsArticle[]>([]);
  const [appsList, setAppsList] = useState<AdmissionApplication[]>([]);
  const [dataLoading, setDataLoading] = useState(false);
  const [dataError, setDataError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Editor state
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

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
    });
    return unsub;
  }, []);

  const isAuthorizedAdmin =
    Boolean(user) && isAllowedAdminEmail(user?.email) && Boolean(user?.emailVerified);

  const loadAdminData = useCallback(async () => {
    if (!isAuthorizedAdmin) return;
    setDataLoading(true);
    setDataError(null);
    try {
      const [publishedItems, draftItems, apps] = await Promise.all([
        fetchPublishedNews(50),
        fetchAdminDrafts(),
        fetchApplications(),
      ]);
      const combined = [...draftItems, ...publishedItems]
        .sort((a, b) => b.createdAtMs - a.createdAtMs)
        .slice(0, 50);
      setNewsList(combined);
      setAppsList(apps);
    } catch {
      setDataError('Не удалось загрузить данные из Firestore. Проверьте права доступа и сеть.');
    } finally {
      setDataLoading(false);
    }
  }, [isAuthorizedAdmin]);

  useEffect(() => {
    if (authReady && isAuthorizedAdmin) {
      void loadAdminData();
    }
  }, [authReady, isAuthorizedAdmin, loadAdminData]);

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
    if (!user || !isAuthorizedAdmin) return;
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
      setFormError('Ошибка записи в Firestore. Убедитесь, что аккаунт подтверждён и правила развёрнуты.');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteNews = async (item: NewsArticle) => {
    if (!isAuthorizedAdmin) return;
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
    if (!user || !isAuthorizedAdmin) return;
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
            'На базе головного филиала в Чиланзаре работает приоритетное направление «Германский техникум».\n\nСтуденты изучают профильные дисциплины по немецким стандартам и готовятся к международной языковой сертификации telc.',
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

  if (!authReady) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center text-sm text-slate-500">
        {language === 'ru' ? 'Проверка авторизации...' : 'Avtorizatsiya tekshirilmoqda...'}
      </div>
    );
  }

  // Not signed in
  if (!user) {
    return (
      <section className="mx-auto max-w-md px-4 py-16">
        <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
          <h1 className="font-display text-xl font-bold text-slate-950">
            Вход в панель администратора
          </h1>
          <p className="mt-2 text-xs leading-relaxed text-slate-600">
            Доступ разрешён только для подтверждённых аккаунтов{' '}
            <span className="font-mono-num font-medium text-slate-900">
              {ALLOWED_ADMIN_EMAILS.join(' и ')}
            </span>
            .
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
                placeholder="admin@topex.uz"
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

  // Signed in, but email not in allowlist
  if (!isAllowedAdminEmail(user.email)) {
    return (
      <section className="mx-auto max-w-lg px-4 py-16">
        <div className="rounded-xl border border-red-200 bg-white p-6 sm:p-8">
          <div className="flex items-center gap-3 text-red-700">
            <ShieldAlert className="h-6 w-6" />
            <h1 className="font-display text-xl font-bold">Доступ запрещён</h1>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Аккаунт <span className="font-mono-num font-medium text-slate-900">{user.email}</span>{' '}
            не входит в белый список администраторов ({ALLOWED_ADMIN_EMAILS.join(', ')}).
          </p>
          <button
            type="button"
            onClick={() => void signOutAdmin()}
            className="mt-6 inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50"
          >
            <LogOut className="h-4 w-4" />
            <span>Выйти из аккаунта</span>
          </button>
        </div>
      </section>
    );
  }

  // Signed in with allowed email, but email not verified
  if (!user.emailVerified) {
    return (
      <section className="mx-auto max-w-lg px-4 py-16">
        <div className="rounded-xl border border-amber-200 bg-white p-6 sm:p-8">
          <h1 className="font-display text-xl font-bold text-slate-950">
            Требуется подтверждение email
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Правила безопасности Firestore требуют подтверждённый email для{' '}
            <span className="font-mono-num font-medium text-slate-900">{user.email}</span>.
            Подтвердите адрес по письму или отметьте email как verified в Firebase Console.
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
              onClick={() => void signOutAdmin()}
              className="min-h-[42px] rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50"
            >
              Выйти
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
          <h1 className="font-display text-2xl font-bold text-slate-950">
            Панель управления Topex Texnikum
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            Администратор: <span className="font-mono-num text-slate-800">{user.email}</span>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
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

      {activeTab === 'news' ? (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* News Editor */}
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

          {/* News List (max 50) */}
          <div className="lg:col-span-7">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="relative flex-1 min-w-[220px]">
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
      ) : (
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
    </section>
  );
}
