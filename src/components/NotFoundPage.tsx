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
    <div className="min-h-screen bg-[#080F1C] text-white flex flex-col selection:bg-[#2563EB] selection:text-white">
      <header className="border-b border-white/10 bg-[#080F1C]/95 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <a
            href="/"
            aria-label="NOVJAX Home"
            className="inline-flex items-center gap-2 shrink-0 rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B82F6]"
          >
            <img
              src="/favicon.jpg"
              alt=""
              aria-hidden="true"
              className="h-8 w-8 object-contain mix-blend-screen shrink-0"
            />
            <img
              src="/assets/aistudio/Name.png"
              alt="NOVJAX"
              className="h-6 w-auto max-w-[140px] sm:max-w-[156px] object-contain mix-blend-screen"
            />
          </a>
        </div>
      </header>

      <main className="relative flex-grow flex items-center justify-center overflow-hidden px-4 sm:px-6 py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(37,99,235,0.18)_0%,rgba(124,58,237,0.08)_40%,transparent_70%)]"
        />
        <div className="relative max-w-lg text-center space-y-6">
          <p className="text-sm font-semibold text-[#60A5FA] tabular-nums">
            Error 404
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white text-balance">
            This page couldn&apos;t be found.
          </h1>
          <p className="text-base text-slate-300 leading-relaxed">
            The link may be outdated or the page may have moved during the
            NOVJAX brand update.
          </p>
          <div className="pt-2">
            <a
              href="/"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#2563EB] hover:bg-[#3B82F6] px-6 py-2.5 text-sm font-semibold text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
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
