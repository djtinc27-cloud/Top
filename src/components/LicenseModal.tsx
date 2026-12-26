import { useEffect, useState } from 'react';
import { ExternalLink, X, ZoomIn, ZoomOut } from 'lucide-react';
import { LICENSE_DOCUMENTS } from '@/src/data/topexData';
import type { Language } from '@/src/types';

interface LicenseModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
}

export function LicenseModal({ isOpen, onClose, language }: LicenseModalProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [failedUrls, setFailedUrls] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activeDoc = LICENSE_DOCUMENTS[activeIndex];
  const hasFailed = Boolean(failedUrls[activeDoc.id]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={
        language === 'uz'
          ? 'Topex Texnikum davlat litsenziyasi'
          : language === 'de'
          ? 'Staatliche Lizenz von Topex Texnikum'
          : 'Государственная лицензия Topex Texnikum'
      }
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-[20px] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-black/[0.08] px-4 py-4 sm:px-6">
          <div className="min-w-0">
            <h3 className="type-headline truncate text-[#1D1D1F]">
              {activeDoc.title[language]}
            </h3>
            <p className="type-footnote text-[#6E6E73]">
              {language === 'uz'
                ? 'Barcha 8 ta yo‘nalish uchun davlat litsenziyasi tasdiqlangan'
                : language === 'de'
                ? 'Staatliche Lizenz für alle 8 Fachrichtungen bestätigt'
                : 'Государственная лицензия подтверждена на все 8 направлений'}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setZoomed((z) => !z)}
              className="inline-flex h-9 items-center gap-1.5 rounded-[8px] bg-[#F5F5F7] px-3 text-[12px] font-medium text-[#1D1D1F] hover:bg-[#ECEEF2]"
            >
              {zoomed ? <ZoomOut className="h-4 w-4" strokeWidth={1.75} /> : <ZoomIn className="h-4 w-4" strokeWidth={1.75} />}
              <span>{zoomed ? '100%' : '150%'}</span>
            </button>
            <a
              href={activeDoc.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-1.5 rounded-[8px] bg-[#F5F5F7] px-3 text-[12px] font-medium text-[#1D1D1F] hover:bg-[#ECEEF2]"
            >
              <ExternalLink className="h-4 w-4" strokeWidth={1.75} />
              <span className="hidden sm:inline">
                {language === 'uz' ? 'Asl nusxa' : language === 'de' ? 'Original' : 'Оригинал'}
              </span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] text-[#515158] hover:bg-[#F5F5F7] hover:text-[#1D1D1F]"
            >
              <X className="h-5 w-5" strokeWidth={1.75} />
            </button>
          </div>
        </div>

        <div className="no-scrollbar flex gap-1 overflow-x-auto border-b border-black/[0.06] bg-[#F5F5F7] px-4 py-2 sm:px-6">
          {LICENSE_DOCUMENTS.map((docItem, idx) => (
            <button
              key={docItem.id}
              type="button"
              onClick={() => {
                setActiveIndex(idx);
                setZoomed(false);
              }}
              className={`h-8 shrink-0 whitespace-nowrap rounded-[8px] px-3 text-[12px] font-medium transition-colors ${
                idx === activeIndex
                  ? 'bg-white text-[#0071E3] shadow-sm'
                  : 'text-[#515158] hover:text-[#1D1D1F]'
              }`}
            >
              {language === 'uz'
                ? `Skan 0${idx + 1}`
                : language === 'de'
                ? `Scan 0${idx + 1}`
                : `Скан 0${idx + 1}`}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-auto bg-[#F5F5F7] p-4 sm:p-6">
          {!hasFailed ? (
            <div className="flex justify-center">
              <img
                src={activeDoc.url}
                alt={activeDoc.title[language]}
                referrerPolicy="no-referrer"
                onError={() => setFailedUrls((prev) => ({ ...prev, [activeDoc.id]: true }))}
                className={`rounded-[12px] bg-white shadow-sm transition-transform duration-200 ${
                  zoomed ? 'w-full max-w-none origin-top scale-110' : 'max-h-[62vh] w-auto object-contain'
                }`}
              />
            </div>
          ) : (
            <div className="mx-auto max-w-md rounded-[16px] bg-white p-6 text-center ring-1 ring-black/[0.05]">
              <p className="type-callout font-medium text-[#1D1D1F]">
                {language === 'uz'
                  ? 'Hozirgi oynada rasmni yuklab bo‘lmadi.'
                  : language === 'de'
                  ? 'Die Vorschau konnte hier nicht geladen werden.'
                  : 'Не удалось загрузить предпросмотр изображения в текущем окне.'}
              </p>
              <a
                href={activeDoc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press mt-4 inline-flex h-10 items-center gap-2 rounded-[10px] bg-[#0071E3] px-4 text-[13px] font-medium text-white hover:bg-[#0062C4]"
              >
                <span>
                  {language === 'uz'
                    ? 'topextexnikum.uz saytida ochish'
                    : language === 'de'
                    ? 'Scan auf topextexnikum.uz öffnen'
                    : 'Открыть скан на topextexnikum.uz'}
                </span>
                <ExternalLink className="h-4 w-4" strokeWidth={1.75} />
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
