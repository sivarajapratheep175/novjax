import React from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { WhatWeDoSection } from './components/WhatWeDoSection';
import { SelectedProjectsSection } from './components/SelectedProjectsSection';
import { HowWeWorkSection } from './components/HowWeWorkSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { LegalPage } from './components/LegalPage';
import { NotFoundPage } from './components/NotFoundPage';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ScrollProgressBar } from './components/ScrollProgressBar';

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';

  if (path === '/privacy-policy') {
    return (
      <ErrorBoundary>
        <LegalPage type="privacy" />
      </ErrorBoundary>
    );
  }

  if (path === '/terms-and-conditions') {
    return (
      <ErrorBoundary>
        <LegalPage type="terms" />
      </ErrorBoundary>
    );
  }

  if (path !== '/' && path !== '/index.html') {
    return (
      <ErrorBoundary>
        <NotFoundPage />
      </ErrorBoundary>
    );
  }

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-nj-bg text-nj-text flex flex-col selection:bg-nj-accent selection:text-nj-accent-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2.5 focus:rounded-lg focus:bg-nj-accent focus:text-nj-accent-ink focus:text-sm focus:font-semibold focus:shadow-lg"
        >
          Skip to main content
        </a>

        <ScrollProgressBar />

        <Navbar />

        <main
          id="main-content"
          tabIndex={-1}
          className="flex-grow focus:outline-none"
        >
          <HeroSection
            onExploreProjects={() => scrollToSection('projects')}
            onGetInTouch={() => scrollToSection('contact')}
          />
          <AboutSection />
          <WhatWeDoSection />
          <SelectedProjectsSection />
          <HowWeWorkSection />
          <ContactSection />
        </main>

        <Footer />

        <FloatingWhatsApp />
      </div>
    </ErrorBoundary>
  );
}
