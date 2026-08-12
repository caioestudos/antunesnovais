import React, { useEffect, useState } from 'react';

interface SectionItem {
  id: string;
  label: string;
}

const SECTIONS: SectionItem[] = [
  { id: 'hero', label: 'Início · Hero' },
  { id: 'secao-institucional-about', label: 'Quem Somos & Números' },
  { id: 'secao-institucional-solutions', label: 'Áreas de Atuação' },
  { id: 'secao-institucional-team', label: 'Equipe & Contato' },
];

export default function SectionProgressRail() {
  const [activeSection, setActiveSection] = useState<string>('hero');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (let i = SECTIONS.length - 1; i >= 0; i--) {
        const sectionEl = document.getElementById(SECTIONS[i].id);
        if (sectionEl) {
          const top = sectionEl.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(SECTIONS[i].id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    if (id === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-center gap-3.5 pointer-events-auto">
      <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-[#C99855]/30 to-[#C99855]" />
      
      {SECTIONS.map((sec, idx) => {
        const isActive = activeSection === sec.id;
        return (
          <button
            key={sec.id}
            onClick={() => scrollTo(sec.id)}
            className="group relative flex items-center justify-center p-1.5 focus:outline-none"
            aria-label={`Navegar para ${sec.label}`}
          >
            {/* Tooltip Label on Hover */}
            <span className="absolute right-8 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none bg-[#172033] text-[#C99855] text-[10px] font-mono font-bold tracking-wider px-3 py-1.5 rounded-lg shadow-xl border border-[#C99855]/30 whitespace-nowrap translate-x-2 group-hover:translate-x-0">
              {String(idx + 1).padStart(2, '0')} · {sec.label}
            </span>

            {/* Glowing Dot */}
            <div
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                isActive
                  ? 'bg-[#C99855] scale-125 shadow-[0_0_12px_#C99855]'
                  : 'bg-white/30 group-hover:bg-[#C99855]/70 group-hover:scale-110'
              }`}
            />
          </button>
        );
      })}

      <div className="w-[1px] h-12 bg-gradient-to-b from-[#C99855] via-[#C99855]/30 to-transparent" />
    </div>
  );
}
