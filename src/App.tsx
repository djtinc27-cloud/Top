import { useCallback, useEffect, useState } from 'react';
import { Header } from '@/src/components/Header';
import { HeroSection } from '@/src/components/HeroSection';
import { PartnerMarquee } from '@/src/components/PartnerMarquee';
import { AdvantagesSection } from '@/src/components/AdvantagesSection';
import { OutcomesSection } from '@/src/components/OutcomesSection';
import { DirectionsSection } from '@/src/components/DirectionsSection';
import { MidPageCta } from '@/src/components/MidPageCta';
import { RoadmapSection } from '@/src/components/RoadmapSection';
import { PhotoAlbumSection } from '@/src/components/PhotoAlbumSection';
import { TeachersSection } from '@/src/components/TeachersSection';
import { AdmissionsSection } from '@/src/components/AdmissionsSection';
import { BranchesSection } from '@/src/components/BranchesSection';
import { NewsSection } from '@/src/components/NewsSection';
import { ConsultationStrip } from '@/src/components/ConsultationStrip';
import { ApplicationForm } from '@/src/components/ApplicationForm';
import { ProgramsCatalogPage, ProgramDetailPage } from '@/src/components/ProgramPages';
import { GermanTrackPage } from '@/src/components/GermanTrackPage';
import { NewsDetailView } from '@/src/components/NewsDetailView';
import { AdminPanel } from '@/src/components/AdminPanel';
import { PollinationsChat } from '@/src/components/PollinationsChat';
import { MobileActionBar } from '@/src/components/MobileActionBar';
import { LicenseModal } from '@/src/components/LicenseModal';
import { Footer } from '@/src/components/Footer';
import { ErrorBoundary } from '@/src/components/ErrorBoundary';
import {
  detectInitialLanguage,
  navigateToRoute,
  parseRoute,
  type AppRoute,
} from '@/src/utils/router';
import { applyPageSeo } from '@/src/utils/seo';
import type { Branch, Language } from '@/src/types';

export default function App() {
  const [language, setLanguage] = useState<Language>(detectInitialLanguage);
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined' ? parseRoute(window.location.pathname) : { page: 'home' }
  );

  const [licenseOpen, setLicenseOpen] = useState(false);
  const [aiChatOpen, setAiChatOpen] = useState(false);
  const [selectedDirectionId, setSelectedDirectionId] = useState<string | undefined>(undefined);
  const [selectedBranchId, setSelectedBranchId] = useState<Branch['id'] | undefined>(undefined);
  const [newsRefresh, setNewsRefresh] = useState(0);
  const [teachersRefresh, setTeachersRefresh] = useState(0);
  const [dynamicNewsMeta, setDynamicNewsMeta] = useState<{
    id: string;
    title: string;
    summary: string;
  } | null>(null);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(parseRoute(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleLanguageChange = useCallback((nextLang: Language) => {
    setLanguage(nextLang);
    try {
      window.localStorage.setItem('topex_lang', nextLang);
    } catch {
      // Ignore storage restriction
    }
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('lang', nextLang);
      window.history.replaceState({}, '', url.pathname + url.search + url.hash);
    }
  }, []);

  useEffect(() => {
    const newsMeta =
      route.page === 'news' && route.articleId && dynamicNewsMeta?.id === route.articleId
        ? dynamicNewsMeta
        : null;
    applyPageSeo(route, language, newsMeta?.title, newsMeta?.summary);
  }, [route, language, dynamicNewsMeta]);

  const handleSelectDirectionOnHome = (directionId: string) => {
    setSelectedDirectionId(directionId);
    const el = document.getElementById('apply');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleApplyForDirection = (directionId: string) => {
    setSelectedDirectionId(directionId);
    navigateToRoute('/apply', language);
  };

  const handleApplyForGerman = () => {
    setSelectedBranchId('german');
    navigateToRoute('/apply', language);
  };

  return (
    <ErrorBoundary>
      <div className="flex min-h-screen flex-col bg-[#F7F8FA] text-[#0F172A]">
        <Header
          language={language}
          onLanguageChange={handleLanguageChange}
          currentRoute={route}
          isAdminView={route.page === 'admin'}
        />

        <main className="flex-1 pb-16 md:pb-0">
          {route.page === 'home' && (
            <>
              <HeroSection
                language={language}
                onOpenAiChat={() => setAiChatOpen(true)}
              />
              <PartnerMarquee language={language} />
              <AdvantagesSection
                language={language}
                onOpenLicenses={() => setLicenseOpen(true)}
              />
              <OutcomesSection language={language} />
              <DirectionsSection
                language={language}
                onSelectDirection={handleSelectDirectionOnHome}
              />
              <MidPageCta
                language={language}
                preselectedDirectionId={selectedDirectionId}
              />
              <RoadmapSection language={language} />
              <PhotoAlbumSection language={language} />
              <TeachersSection
                language={language}
                refreshSignal={teachersRefresh}
              />
              <AdmissionsSection language={language} />
              <BranchesSection
                language={language}
                onOpenLicenses={() => setLicenseOpen(true)}
              />
              <NewsSection
                language={language}
                refreshSignal={newsRefresh}
              />
              <ConsultationStrip
                language={language}
                onOpenAiChat={() => setAiChatOpen(true)}
              />
              <ApplicationForm
                language={language}
                preselectedDirectionId={selectedDirectionId}
                preselectedBranchId={selectedBranchId}
              />
            </>
          )}

          {route.page === 'programs' && (
            <ProgramsCatalogPage
              language={language}
              onApplyForDirection={handleApplyForDirection}
            />
          )}

          {route.page === 'program-detail' && (
            <ProgramDetailPage
              language={language}
              selectedSlug={route.slug}
              onApplyForDirection={handleApplyForDirection}
            />
          )}

          {route.page === 'german' && (
            <GermanTrackPage
              language={language}
              onApplyForGerman={handleApplyForGerman}
            />
          )}

          {route.page === 'teachers' && (
            <TeachersSection
              language={language}
              fullPage
              refreshSignal={teachersRefresh}
            />
          )}

          {route.page === 'campuses' && (
            <BranchesSection
              language={language}
              fullPage
              onOpenLicenses={() => setLicenseOpen(true)}
            />
          )}

          {route.page === 'news' && route.articleId && (
            <NewsDetailView
              articleId={route.articleId}
              language={language}
              onLoadedMeta={(title, summary) =>
                setDynamicNewsMeta({ id: route.articleId!, title, summary })
              }
            />
          )}

          {route.page === 'news' && !route.articleId && (
            <NewsSection
              language={language}
              fullPage
              refreshSignal={newsRefresh}
            />
          )}

          {route.page === 'apply' && (
            <ApplicationForm
              language={language}
              preselectedDirectionId={selectedDirectionId}
              preselectedBranchId={selectedBranchId}
              fullPage
            />
          )}

          {route.page === 'admin' && (
            <AdminPanel
              language={language}
              onNewsMutated={() => setNewsRefresh((n) => n + 1)}
              onTeachersMutated={() => setTeachersRefresh((n) => n + 1)}
            />
          )}
        </main>

        <Footer language={language} onLanguageChange={handleLanguageChange} />

        <LicenseModal
          isOpen={licenseOpen}
          onClose={() => setLicenseOpen(false)}
          language={language}
        />

        {route.page !== 'admin' && (
          <>
            <PollinationsChat
              isOpen={aiChatOpen}
              onToggle={setAiChatOpen}
              language={language}
            />
            <MobileActionBar
              language={language}
              onOpenAiChat={() => setAiChatOpen(true)}
            />
          </>
        )}
      </div>
    </ErrorBoundary>
  );
}
