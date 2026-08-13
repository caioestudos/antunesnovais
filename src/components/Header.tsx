import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, Menu, X, Shield, ChevronRight } from 'lucide-react';
import GGSLogo from './GGSLogo';
import { GGS_COMPANY_INFO } from '../data';

interface HeaderProps {
  onNavigate: (sectionId: string) => void;
  onOpenDiagnostic: () => void;
}

export default function Header({ onNavigate, onOpenDiagnostic }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: 'Início', id: 'hero' },
    { label: 'Quem Somos', id: 'quem-somos' },
    { label: 'Diferenciais', id: 'numeros' },
    { label: 'Áreas de Atuação', id: 'solucoes' },
    { label: 'Equipe', id: 'equipe' },
    { label: 'Contato', id: 'contato' },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-[#0D1424]/90 backdrop-blur-xl border-b border-[#C99855]/20 py-3 shadow-2xl'
          : 'bg-gradient-to-b from-[#0D1424]/75 to-transparent py-3.5 sm:py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between min-h-12">
        
        {/* Brand Logo */}
        <div 
          onClick={() => handleNavClick('hero')} 
          className="cursor-pointer group flex items-center gap-2"
        >
          <GGSLogo variant="gold" size="md" showSubtext={true} />
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className="text-xs font-mono tracking-widest text-slate-300 hover:text-[#C99855] uppercase transition-colors relative group py-1 cursor-pointer"
            >
              <span>{link.label}</span>
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-[#C99855] to-[#D69B50] transition-all duration-300 group-hover:w-full" />
            </button>
          ))}
        </nav>

        {/* Single Action Button (Ultra-Clean Header) */}
        <div className="hidden sm:flex items-center">
          <a
            href={`https://wa.me/${GGS_COMPANY_INFO.whatsapp}?text=${encodeURIComponent('Olá! Gostaria de agendar uma consulta com o Antunes Novaes Advogados.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 bg-gradient-to-r from-[#C99855] via-[#F3D6A5] to-[#A97032] text-[#0D1424] font-extrabold text-[11px] font-mono tracking-wider rounded-lg hover:shadow-[0_0_20px_rgba(201,152,85,0.5)] hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center space-x-1.5 cursor-pointer border border-[#F7E5C4]/40 shadow-md"
          >
            <MessageCircle className="w-3.5 h-3.5 fill-current" />
            <span>AGENDAR CONSULTORIA</span>
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden min-w-11 min-h-11 p-2.5 bg-[#172033]/90 border border-[#C99855]/30 text-white rounded-xl cursor-pointer flex items-center justify-center"
          aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden h-[calc(100dvh-72px)] overflow-y-auto bg-[#0D1424]/98 backdrop-blur-2xl border-b border-[#C99855]/20 px-5 py-6 space-y-5 animate-in slide-in-from-top duration-300">
          <nav className="flex flex-col">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className="min-h-12 text-left py-3 text-sm font-mono tracking-wider text-slate-200 hover:text-[#C99855] border-b border-white/5 flex items-center justify-between"
              >
                <span>{link.label}</span>
                <ChevronRight className="w-4 h-4 text-[#C99855]" />
              </button>
            ))}
          </nav>

          <div className="pt-4 flex flex-col space-y-3">
            <button
              onClick={() => {
                onOpenDiagnostic();
                setMobileMenuOpen(false);
              }}
              className="w-full min-h-12 py-3 bg-[#172033] text-[#C99855] border border-[#C99855]/30 rounded-xl text-xs font-bold font-mono tracking-wider flex items-center justify-center space-x-2"
            >
              <Shield className="w-4 h-4" />
              <span>ENVIAR MINHA DEMANDA</span>
            </button>

            <a
              href={`https://wa.me/${GGS_COMPANY_INFO.whatsapp}?text=${encodeURIComponent('Olá! Gostaria de agendar uma consulta com o Antunes Novaes Advogados.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-12 py-3.5 bg-gradient-to-r from-[#C99855] via-[#F3D6A5] to-[#A97032] text-[#0D1424] font-extrabold text-xs font-mono tracking-wider rounded-xl flex items-center justify-center space-x-2 border border-[#F7E5C4]/40 shadow-lg"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>AGENDAR CONSULTORIA JURÍDICA</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
