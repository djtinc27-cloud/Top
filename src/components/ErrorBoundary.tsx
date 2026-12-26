import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Application boundary caught error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="mx-auto my-16 max-w-lg rounded-[20px] bg-[#F5F5F7] p-8 text-center ring-1 ring-black/[0.06]">
          <h2 className="type-title-2 text-[#1D1D1F]">
            Произошла непредвиденная ошибка
          </h2>
          <p className="type-callout mt-2 text-[#515158]">
            Обновите страницу или свяжитесь с приёмной комиссией.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="btn-press h-11 rounded-[10px] bg-[#0071E3] px-5 text-[14px] font-medium text-white hover:bg-[#0062C4]"
            >
              Обновить страницу
            </button>
            <a
              href="tel:+998555884477"
              className="btn-press inline-flex h-11 items-center justify-center rounded-[10px] bg-white px-5 text-[14px] font-medium text-[#1D1D1F] ring-1 ring-black/[0.08] hover:bg-[#ECEEF2]"
            >
              Позвонить
            </a>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
