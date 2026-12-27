import React, { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { Footer } from "./Footer";

export const NotFoundPage: React.FC = () => {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Page Not Found | NOVJAX";
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <div className="min-h-screen bg-nj-bg text-nj-text flex flex-col selection:bg-nj-accent selection:text-nj-accent-ink transition-colors">
      <header className="border-b border-nj-border bg-nj-header backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <a
            href="/"
            aria-label="NOVJAX Home"
            className="inline-flex items-center gap-2.5 shrink-0 rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-nj-accent"
          >
            <img
              src="/assets/novjax-icon.png"
              alt="NOVJAX"
              className="h-8 w-auto object-contain shrink-0"
            />
          </a>
        </div>
      </header>

      <main className="relative flex-grow flex items-center justify-center overflow-hidden px-4 sm:px-6 py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 40%, var(--nj-glow) 0%, transparent 65%)",
          }}
        />
        <div className="relative max-w-lg text-center space-y-6">
          <p className="text-sm font-semibold text-nj-accent-text tabular-nums">
            Error 404
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-nj-text text-balance">
            This page couldn&apos;t be found.
          </h1>
          <p className="text-base text-nj-secondary leading-relaxed">
            The link may be outdated or the page may have been moved.
          </p>
          <div className="pt-2">
            <a
              href="/"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-nj-accent hover:bg-nj-accent-hover px-6 py-2.5 text-sm font-semibold text-nj-accent-ink transition-colors"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Home
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};
