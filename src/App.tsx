import React, { useState } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import StatsSection from './components/StatsSection';
import AboutSection from './components/AboutSection';
import SolutionsSection from './components/SolutionsSection';
import TeamSection from './components/TeamSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import DiagnosticModal from './components/DiagnosticModal';
import DailySplashIntro from './components/DailySplashIntro';
import SectionProgressRail from './components/SectionProgressRail';
import InteractiveDiagnosticBanner from './components/InteractiveDiagnosticBanner';
import { GGS_COMPANY_INFO } from './data';
import { MessageCircle } from 'lucide-react';

import BackgroundScrollCanvas from './components/BackgroundScrollCanvas';

export default function App() {
  const [isDiagnosticOpen, setIsDiagnosticOpen] = useState(false);
  const [forceSplashOpen, setForceSplashOpen] = useState(false);

  // Smooth scroll handler
  const handleNavigate = (sectionId: string) => {
    if (sectionId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const targetElement = document.getElementById(sectionId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#090F1D] text-slate-100 flex flex-col relative selection:bg-[#C99855] selection:text-[#0D1424]">

      {/* Background de marca animado pela rolagem */}
      <BackgroundScrollCanvas />

      {/* Floating Side Progress Rail */}
      <SectionProgressRail />

      {/* Daily Splash Intro (1x ao dia ou preview) */}
      <DailySplashIntro
        forceShow={forceSplashOpen}
        onClose={() => setForceSplashOpen(false)}
      />

      {/* Header */}
      <Header
        onNavigate={handleNavigate}
        onOpenDiagnostic={() => setIsDiagnosticOpen(true)}
      />

      {/* Main Content Sections (Clean Flow without Overlaps) */}
      <main className="relative z-10 flex-grow">
        <HeroSection
          onNavigate={handleNavigate}
          onOpenDiagnostic={() => setIsDiagnosticOpen(true)}
        />
        <AboutSection />
        <StatsSection />
        <SolutionsSection />
        <InteractiveDiagnosticBanner
          onOpenDiagnostic={() => setIsDiagnosticOpen(true)}
        />
        <TeamSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenSplash={() => setForceSplashOpen(true)}
      />

      {/* Interactive Legal Diagnostic Audit Modal */}
      <DiagnosticModal
        isOpen={isDiagnosticOpen}
        onClose={() => setIsDiagnosticOpen(false)}
      />

      {/* Floating WhatsApp Button (Apenas Ícone) */}
      <a
        href={`https://wa.me/${GGS_COMPANY_INFO.whatsapp}?text=${encodeURIComponent('Olá! Gostaria de falar com a equipe do Antunes Novaes Advogados.')}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 sm:bottom-6 sm:right-6 z-40 cursor-pointer"
        aria-label="Atendimento do Antunes Novaes Advogados pelo WhatsApp"
      >
        <div className="w-13 h-13 sm:w-14 sm:h-14 bg-gradient-to-r from-[#C99855] via-[#F3D6A5] to-[#A97032] text-[#0D1424] rounded-full flex items-center justify-center shadow-[0_0_25px_rgba(201,152,85,0.4)] hover:scale-110 active:scale-95 transition-all duration-300 relative border border-[#F7E5C4]/40">
          <span className="absolute inset-0 rounded-full bg-[#C99855] animate-ping opacity-25" />
          <MessageCircle className="w-6 h-6 relative z-10 fill-current" />
        </div>
      </a>

    </div>
  );
}
