import { useEffect, useState } from 'react';
import { Header } from '@/src/components/Header';
import { HeroSection } from '@/src/components/HeroSection';
import { PartnerMarquee } from '@/src/components/PartnerMarquee';
import { AdvantagesSection } from '@/src/components/AdvantagesSection';
import { OutcomesSection } from '@/src/components/OutcomesSection';
import { DirectionsSection } from '@/src/components/DirectionsSection';
import { RoadmapSection } from '@/src/components/RoadmapSection';
import { PhotoAlbumSection } from '@/src/components/PhotoAlbumSection';
import { AdmissionsSection } from '@/src/components/AdmissionsSection';
import { BranchesSection } from '@/src/components/BranchesSection';
import { NewsSection } from '@/src/components/NewsSection';
import { ConsultationStrip } from '@/src/components/ConsultationStrip';
import { ApplicationForm } from '@/src/components/ApplicationForm';
import { PollinationsChat } from '@/src/components/PollinationsChat';
import { LicenseModal } from '@/src/components/LicenseModal';
import { Footer } from '@/src/components/Footer';
import { ErrorBoundary } from '@/src/components/ErrorBoundary';
import type { Language } from '@/src/types';

export default function App() {
  const [language, setLanguage] = useState<Language>(() => {
    try {
      const saved = window.localStorage.getItem('topex_lang');
      if (saved === 'uz' || saved === 'en' || saved === 'ru') return saved;
      return 'ru';
    } catch {
      return 'ru';
    }
  });

  const [licenseOpen, setLicenseOpen] = useState(false);
  const [aiChatOpen, setAiChatOpen] = useState(false);
  const [selectedDirectionId, setSelectedDirectionId] = useState<string | undefined>(undefined);

  useEffect(() => {
    try {
      window.localStorage.setItem('topex_lang', language);
    } catch {
      // Ignore storage errors
    }
    document.documentElement.lang = language;
  }, [language]);

  return (
    <ErrorBoundary>
      <div className="flex min-h-screen flex-col bg-[#F7F8FA] text-[#0F172A]">
        <Header language={language} onLanguageChange={setLanguage} />

        <main className="flex-1">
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
            onSelectDirection={(id) => setSelectedDirectionId(id)}
          />
          <RoadmapSection language={language} />
          <PhotoAlbumSection language={language} />
          <AdmissionsSection language={language} />
          <BranchesSection language={language} />
          <NewsSection language={language} />
          <ConsultationStrip
            language={language}
            onOpenAiChat={() => setAiChatOpen(true)}
          />
          <ApplicationForm
            language={language}
            preselectedDirectionId={selectedDirectionId}
          />
        </main>

        <Footer language={language} />

        <LicenseModal
          isOpen={licenseOpen}
          onClose={() => setLicenseOpen(false)}
          language={language}
        />

        <PollinationsChat
          isOpen={aiChatOpen}
          onToggle={setAiChatOpen}
          language={language}
        />
      </div>
    </ErrorBoundary>
  );
}
