import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Header } from '@/src/components/Header';
import { AdminPanel } from '@/src/components/AdminPanel';
import { ErrorBoundary } from '@/src/components/ErrorBoundary';
import type { Language } from '@/src/types';
import './index.css';

function AdminApp() {
  const [language, setLanguage] = useState<Language>('ru');

  return (
    <ErrorBoundary>
      <div className="flex min-h-screen flex-col bg-[#F7F8FA] text-[#0F172A]">
        <Header
          language={language}
          onLanguageChange={setLanguage}
          isAdminView
        />
        <main className="flex-1">
          <AdminPanel
            language={language}
            onNewsMutated={() => undefined}
            onTeachersMutated={() => undefined}
          />
        </main>
      </div>
    </ErrorBoundary>
  );
}

createRoot(document.getElementById('admin-root')!).render(<AdminApp />);
