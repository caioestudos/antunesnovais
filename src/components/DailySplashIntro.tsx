import React, { useEffect, useState } from 'react';
import GGSLogo from './GGSLogo';
import { GGS_COMPANY_INFO } from '../data';
import { ArrowRight, ShieldCheck, Award, Users, Sparkles, X } from 'lucide-react';

interface DailySplashIntroProps {
  forceShow?: boolean;
  onClose?: () => void;
}

export default function DailySplashIntro({ forceShow = false, onClose }: DailySplashIntroProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    const todayStr = new Date().toISOString().split('T')[0];
    const lastSeenDate = localStorage.getItem('antunes_novaes_daily_splash_last_date');

    if (forceShow || lastSeenDate !== todayStr) {
      setIsVisible(true);
    }
  }, [forceShow]);

  const handleEnterPortal = () => {
    const todayStr = new Date().toISOString().split('T')[0];
    localStorage.setItem('antunes_novaes_daily_splash_last_date', todayStr);

    setIsFadingOut(true);
    setTimeout(() => {
      setIsVisible(false);
      setIsFadingOut(false);
      if (onClose) onClose();
    }, 600);
  };

  if (!isVisible) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#090F1D] text-white transition-all duration-700 select-none ${
        isFadingOut ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* Background Decorative Gold Radial Orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#C99855]/8 rounded-full blur-[160px] pointer-events-none animate-pulse-glow" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-[#172033]/40 rounded-full blur-[120px] pointer-events-none" />

      {/* Subtle Grid Overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(to right, #C99855 1px, transparent 1px), linear-gradient(to bottom, #C99855 1px, transparent 1px)`,
          backgroundSize: '48px 48px',
        }}
      />

      {/* Close button if forced preview */}
      {forceShow && (
        <button
          onClick={handleEnterPortal}
          className="absolute top-6 right-6 p-3 bg-[#172033] hover:bg-[#24334D] border border-[#C99855]/30 text-[#C99855] rounded-full transition-all cursor-pointer z-20"
          title="Fechar Introdução"
        >
          <X className="w-5 h-5" />
        </button>
      )}

      {/* Main Content Box */}
      <div className="relative max-w-2xl w-full text-center space-y-8 z-10 px-4 sm:px-8 py-10 glass-law-card rounded-3xl border border-[#C99855]/35 shadow-[0_0_80px_rgba(201,152,85,0.15)]">
        
        {/* Top Welcome Badge */}
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 bg-[#172033] border border-[#C99855]/40 rounded-full shadow-lg">
          <Sparkles className="w-3.5 h-3.5 text-[#C99855] animate-spin" />
          <span className="text-[10px] font-mono font-bold tracking-[0.25em] text-[#C99855] uppercase">
            BEM-VINDO · SERRA TALHADA-PE
          </span>
        </div>

        {/* Large Logo Emblem */}
        <div className="flex flex-col items-center justify-center py-2 transform hover:scale-[1.02] transition-transform duration-500">
          <GGSLogo type="full" size="xl" />
        </div>

        {/* Main Positioning Headline */}
        <div className="space-y-3">
          <h1 className="text-2xl sm:text-4xl font-extrabold font-display tracking-tight text-white leading-tight">
            Advocacia especializada, <br className="hidden sm:block" />
            <span className="gold-text font-black">efetiva e personalizada.</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-lg mx-auto font-sans leading-relaxed">
            Orientação jurídica responsável, técnica e próxima, com clareza em cada etapa do atendimento.
          </p>
        </div>

        {/* Quick Highlights */}
        <div className="grid grid-cols-3 gap-3 py-4 border-y border-white/10 max-w-md mx-auto">
          <div className="text-center">
            <span className="text-xl sm:text-2xl font-black font-display text-white gold-text block">4</span>
            <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wider">Áreas</span>
          </div>
          <div className="text-center border-x border-white/10">
            <span className="text-xl sm:text-2xl font-black font-display text-[#C99855] block">1:1</span>
            <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wider">Atendimento</span>
          </div>
          <div className="text-center">
            <span className="text-xl sm:text-2xl font-black font-display text-white block">PE</span>
            <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wider">Serra Talhada</span>
          </div>
        </div>

        {/* Action Button to Enter Site */}
        <div>
          <button
            onClick={handleEnterPortal}
            className="w-full sm:w-auto px-10 py-4 bg-gradient-to-r from-[#C99855] via-[#D69B50] to-[#C99855] text-[#0D1424] font-black text-xs font-mono tracking-widest uppercase rounded-2xl hover:shadow-[0_0_40px_rgba(201,152,85,0.5)] hover:scale-[1.03] active:scale-[0.97] transition-all flex items-center justify-center space-x-3 mx-auto cursor-pointer shadow-xl"
          >
            <span>CONHECER O ESCRITÓRIO</span>
            <ArrowRight className="w-4 h-4 stroke-[3]" />
          </button>
          <span className="text-[10px] font-mono text-slate-500 block mt-3">
            Exibido 1x ao dia · Antunes Novaes Advogados
          </span>
        </div>

      </div>
    </div>
  );
}
