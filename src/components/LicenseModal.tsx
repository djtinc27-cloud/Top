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
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-5 py-3.5">
          <div className="min-w-0">
            <h3 className="font-display truncate text-base font-bold text-slate-950">
              {activeDoc.title[language]}
            </h3>
            <p className="text-xs text-slate-500">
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
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-200 px-3 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
              <span>{zoomed ? '100%' : '150%'}</span>
            </button>
            <a
              href={activeDoc.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-200 px-3 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              <ExternalLink className="h-4 w-4" />
              <span className="hidden sm:inline">
                {language === 'uz' ? 'Asl nusxa' : language === 'de' ? 'Original' : 'Оригинал'}
              </span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="flex gap-1.5 overflow-x-auto border-b border-slate-200 bg-slate-50 px-5 py-2.5">
          {LICENSE_DOCUMENTS.map((docItem, idx) => (
            <button
              key={docItem.id}
              type="button"
              onClick={() => {
                setActiveIndex(idx);
                setZoomed(false);
              }}
              className={`shrink-0 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                idx === activeIndex
                  ? 'bg-[#1D4ED8] text-white'
                  : 'bg-white text-slate-700 hover:bg-slate-100'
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

        <div className="flex-1 overflow-auto bg-slate-100 p-4 sm:p-6">
          {!hasFailed ? (
            <div className="flex justify-center">
              <img
                src={activeDoc.url}
                alt={activeDoc.title[language]}
                referrerPolicy="no-referrer"
                onError={() => setFailedUrls((prev) => ({ ...prev, [activeDoc.id]: true }))}
                className={`rounded-lg border border-slate-200 bg-white transition-transform duration-200 ${
                  zoomed ? 'w-full max-w-none scale-110 origin-top' : 'max-h-[62vh] w-auto object-contain'
                }`}
              />
            </div>
          ) : (
            <div className="mx-auto max-w-md rounded-xl border border-slate-200 bg-white p-6 text-center">
              <p className="text-sm font-medium text-slate-900">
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
                className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-4 py-2 text-xs font-medium text-white hover:bg-[#1E40AF]"
              >
                <span>
                  {language === 'uz'
                    ? 'topextexnikum.uz saytida ochish'
                    : language === 'de'
                    ? 'Scan auf topextexnikum.uz öffnen'
                    : 'Открыть скан на topextexnikum.uz'}
                </span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
