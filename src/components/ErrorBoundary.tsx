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
      <div className="min-h-screen bg-nj-bg text-nj-text flex flex-col items-center justify-center px-4 sm:px-6 py-20 text-center">
        <div className="flex items-center gap-2.5 mb-8">
          <img
            src="/assets/novjax-icon.png"
            alt=""
            className="h-9 w-auto object-contain"
          />
          <img
            src="/assets/novjax-wordmark.png"
            alt="NOVJAX"
            className="h-4 w-auto object-contain invert dark:invert-0"
          />
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-nj-text max-w-md text-balance">
          Something went wrong.
        </h1>
        <p className="mt-3 text-sm sm:text-base text-nj-secondary max-w-md leading-relaxed">
          An unexpected error interrupted this page. Please reload to return to
          NOVJAX.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-nj-accent hover:bg-nj-accent-hover px-5 py-2.5 text-sm font-semibold text-nj-accent-ink transition-colors cursor-pointer"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            Reload Page
          </button>
          <a
            href="/"
            className="inline-flex min-h-[44px] items-center rounded-lg border border-nj-border-strong bg-nj-surface hover:border-nj-accent-border px-5 py-2.5 text-sm font-semibold text-nj-text transition-colors"
          >
            Go Home
          </a>
        </div>
      </div>
    );
  }
}
