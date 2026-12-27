import React from "react";
import { RefreshCw } from "lucide-react";

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error("NOVJAX UI error:", error, info);
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div className="min-h-screen bg-[#080F1C] text-white flex flex-col items-center justify-center px-4 sm:px-6 py-20 text-center">
        <div className="flex items-center gap-2.5 mb-8">
          <img
            src="/favicon.jpg"
            alt=""
            aria-hidden="true"
            className="h-9 w-9 object-contain mix-blend-screen"
          />
          <img
            src="/assets/aistudio/Name.png"
            alt="NOVJAX"
            className="h-6 w-auto object-contain mix-blend-screen"
          />
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white max-w-md text-balance">
          Something went wrong.
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-md leading-relaxed">
          An unexpected error interrupted this page. Please reload to return to
          NOVJAX.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] hover:bg-[#3B82F6] px-5 py-2.5 text-sm font-semibold text-white transition-colors cursor-pointer"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            Reload Page
          </button>
          <a
            href="/"
            className="inline-flex min-h-[44px] items-center rounded-lg border border-white/20 hover:border-white/40 px-5 py-2.5 text-sm font-semibold text-white transition-colors"
          >
            Go Home
          </a>
        </div>
      </div>
    );
  }
}
