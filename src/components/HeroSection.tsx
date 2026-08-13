import React from 'react';
import { Shield, ArrowUpRight, CheckCircle2, Award, Users, Building2, ChevronRight, Sparkles } from 'lucide-react';
import { GGS_HERO_DATA, GGS_COMPANY_INFO } from '../data';
import GGSLogo from './GGSLogo';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
  onOpenDiagnostic: () => void;
}

export default function HeroSection({ onNavigate, onOpenDiagnostic }: HeroSectionProps) {
  return (
    <section
      className="relative min-h-[100svh] pt-24 pb-14 sm:pt-40 sm:pb-28 flex flex-col justify-center overflow-hidden bg-transparent"
      id="hero"
    >
      {/* Background Decorative Gradient Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C99855]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-[#172033]/40 rounded-full blur-[100px] pointer-events-none" />

      {/* Subtle Grid Lines Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(to right, #C99855 1px, transparent 1px), linear-gradient(to bottom, #C99855 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 sm:gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline & Value Proposition */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-center lg:text-left">
            
            {/* Top Location Pill */}
            <div className="inline-flex max-w-full items-center space-x-2 px-3.5 sm:px-4 py-2 bg-[#172033]/80 border border-[#C99855]/30 rounded-full shadow-lg backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-[#C99855] animate-pulse" />
              <span className="text-[9px] sm:text-[11px] font-mono font-bold tracking-[0.14em] sm:tracking-widest text-[#C99855] uppercase truncate">
                {GGS_HERO_DATA.tagline}
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-[2.55rem] sm:text-6xl lg:text-7xl font-normal tracking-[-0.04em] text-white font-display leading-[1.04] text-balance">
              Orientação jurídica <br className="hidden sm:block" />
              com <span className="gold-text font-black">clareza</span>, <br />
              proximidade e segurança.
            </h1>

            {/* Subtitle */}
            <p className="text-sm sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-sans font-normal text-pretty">
              {GGS_HERO_DATA.subtitle}
            </p>

            {/* Call To Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href={`https://wa.me/${GGS_COMPANY_INFO.whatsapp}?text=${encodeURIComponent('Olá! Preciso de orientação jurídica e gostaria de falar com a equipe do Antunes Novaes Advogados.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-12 px-6 sm:px-8 py-3.5 sm:py-4 bg-gradient-to-r from-[#C99855] via-[#F3D6A5] to-[#A97032] text-[#0D1424] font-extrabold text-[11px] sm:text-xs font-mono tracking-widest uppercase rounded-xl hover:shadow-[0_0_30px_rgba(201,152,85,0.5)] hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center space-x-3 cursor-pointer shadow-lg border border-[#F7E5C4]/40"
              >
                <span>FALAR COM A EQUIPE</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <button
                onClick={onOpenDiagnostic}
                className="w-full sm:w-auto min-h-12 px-6 sm:px-8 py-3.5 sm:py-4 bg-[#172033] hover:bg-[#24334D] text-[#C99855] border border-[#C99855]/30 font-bold text-[11px] sm:text-xs font-mono tracking-widest uppercase rounded-xl transition-all flex items-center justify-center space-x-2 cursor-pointer"
              >
                <Shield className="w-4 h-4 text-[#C99855]" />
                <span>CONTAR MINHA DEMANDA</span>
              </button>
            </div>

            {/* Key Trust Signals */}
            <div className="pt-5 sm:pt-6 border-t border-slate-800/80 grid grid-cols-3 gap-2 sm:gap-4 max-w-lg mx-auto lg:mx-0">
              <div>
                <span className="text-2xl sm:text-3xl font-extrabold text-white font-display block">4</span>
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Áreas de Atuação</span>
              </div>
              <div>
                <span className="text-2xl sm:text-3xl font-extrabold text-[#C99855] font-display block">1:1</span>
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Atendimento Próximo</span>
              </div>
              <div>
                <span className="text-2xl sm:text-3xl font-extrabold text-white font-display block">PE</span>
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Serra Talhada</span>
              </div>
            </div>

          </div>

          {/* Right Column: Premium Interactive Institutional Card */}
          <div className="lg:col-span-5 relative">
            
            {/* Glow Background Card frame */}
            <div className="relative glass-law-card rounded-[1.4rem] sm:rounded-3xl p-5 sm:p-10 shadow-2xl border border-[#C99855]/30 space-y-6 sm:space-y-8">
              
              {/* Card Header with Logo */}
              <div className="flex items-center justify-between border-b border-white/10 pb-6">
                <div>
                  <span className="text-[10px] font-mono tracking-widest text-[#C99855] uppercase block mb-1">
                    ANTUNES NOVAES ADVOGADOS
                  </span>
                  <h3 className="text-xl font-extrabold text-white font-display">
                    Serra Talhada – PE
                  </h3>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-[#172033] border border-[#C99855]/30 flex items-center justify-center p-2">
                  <GGSLogo type="symbol" size="md" />
                </div>
              </div>

              {/* Central Value Highlights */}
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle2 className="w-5 h-5 text-[#C99855] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-white font-display">Atendimento Personalizado</h4>
                    <p className="text-xs text-slate-400 font-sans mt-0.5">
                      Análise cuidadosa das necessidades e particularidades de cada cliente.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <CheckCircle2 className="w-5 h-5 text-[#C99855] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-white font-display">Orientação Clara</h4>
                    <p className="text-xs text-slate-400 font-sans mt-0.5">
                      Comunicação direta para que você compreenda os caminhos jurídicos disponíveis.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <CheckCircle2 className="w-5 h-5 text-[#C99855] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-white font-display">Presença Regional</h4>
                    <p className="text-xs text-slate-400 font-sans mt-0.5">
                      Escritório sediado em Serra Talhada, com atendimento presencial e por WhatsApp.
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom Direct Interactive Link */}
              <div className="pt-4 border-t border-white/10">
                <button
                  onClick={() => onNavigate('solucoes')}
                  className="w-full py-3.5 bg-[#172033] hover:bg-[#24334D] text-[#C99855] font-bold text-xs font-mono tracking-wider rounded-xl transition-all flex items-center justify-center space-x-2 group cursor-pointer border border-[#C99855]/20"
                >
                  <span>CONHECER TODAS AS SOLUÇÕES JURÍDICAS</span>
                  <ChevronRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
