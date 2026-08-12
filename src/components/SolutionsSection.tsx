import React, { useState } from 'react';
import { GGS_SOLUTIONS_TEXT, GGS_PRACTICE_AREAS, GGS_COMPANY_INFO } from '../data';
import { PracticeArea } from '../types';
import {
  Building2,
  Users,
  Percent,
  FileCheck,
  Sprout,
  Scale,
  ShieldAlert,
  TrendingUp,
  ArrowRight,
  CheckCircle2,
  X,
  MessageCircle
} from 'lucide-react';
import { Landmark, Ship, ShieldCheck } from 'lucide-react';

export default function SolutionsSection() {
  const [selectedArea, setSelectedArea] = useState<PracticeArea | null>(null);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Building2': return Building2;
      case 'Users': return Users;
      case 'ReceiptPercent': return Percent;
      case 'Percent': return Percent;
      case 'FileCheck': return FileCheck;
      case 'Sprout': return Sprout;
      case 'Scale': return Scale;
      case 'ShieldAlert': return ShieldAlert;
      case 'TrendingUp': return TrendingUp;
      case 'Landmark': return Landmark;
      case 'Ship': return Ship;
      case 'ShieldCheck': return ShieldCheck;
      default: return Scale;
    }
  };

  return (
    <section className="relative py-20 sm:py-32 bg-transparent border-t border-[#C99855]/15 overflow-hidden" id="solucoes">
      {/* Background Decorative Element */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-[#C99855]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <span className="text-[10px] font-mono tracking-[0.3em] text-[#C99855] uppercase block mb-2">
            ORIENTAÇÃO JURÍDICA ESPECIALIZADA
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-display tracking-tight">
            {GGS_SOLUTIONS_TEXT.title}
          </h2>
          <p className="text-sm sm:text-base text-slate-300 mt-4 font-sans leading-relaxed">
            {GGS_SOLUTIONS_TEXT.subtitle}
          </p>
        </div>

        {/* Practice Areas Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {GGS_PRACTICE_AREAS.map((area) => {
            const IconComp = getIcon(area.iconName);
            return (
              <div
                key={area.id}
                onClick={() => setSelectedArea(area)}
                className="glass-law-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between cursor-pointer group hover:border-[#C99855]/60 hover:shadow-[0_0_35px_rgba(201,152,85,0.2)] hover:-translate-y-1.5 transition-all duration-300 shadow-xl relative overflow-hidden"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#172033] border border-[#C99855]/20 flex items-center justify-center text-[#C99855] mb-6 group-hover:scale-110 transition-transform">
                    <IconComp className="w-6 h-6" />
                  </div>

                  <h3 className="text-lg font-bold text-white font-display leading-snug group-hover:text-[#C99855] transition-colors">
                    {area.title}
                  </h3>

                  <p className="text-xs text-slate-400 font-sans mt-3 leading-relaxed">
                    {area.shortDesc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between text-xs font-mono text-[#C99855] group-hover:translate-x-1 transition-transform">
                  <span>SABER MAIS</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Detail Modal for Selected Area */}
      {selectedArea && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-300">
          <div className="relative w-full max-w-2xl bg-[#0D1424] border border-[#C99855]/40 rounded-3xl p-6 sm:p-10 shadow-2xl space-y-6 text-white max-h-[90vh] overflow-y-auto">
            
            <button
              onClick={() => setSelectedArea(null)}
              className="absolute top-6 right-6 p-2 bg-[#172033] hover:bg-[#24334D] rounded-full text-slate-300 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center space-x-4 border-b border-white/10 pb-6">
              <div className="w-14 h-14 rounded-2xl bg-[#172033] border border-[#C99855]/30 flex items-center justify-center text-[#C99855]">
                {React.createElement(getIcon(selectedArea.iconName), { className: 'w-7 h-7' })}
              </div>
              <div>
                <span className="text-[10px] font-mono tracking-widest text-[#C99855] uppercase block">
                  ÁREA DE ATUAÇÃO
                </span>
                <h3 className="text-2xl font-extrabold text-white font-display">
                  {selectedArea.title}
                </h3>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-bold text-white font-display uppercase tracking-wider">
                Como podemos orientar:
              </h4>
              <p className="text-sm text-slate-300 font-sans leading-relaxed">
                {selectedArea.fullDesc}
              </p>
            </div>

            <div className="space-y-3">
              <h4 className="text-sm font-bold text-white font-display uppercase tracking-wider">
                Pontos do atendimento:
              </h4>
              <div className="space-y-2">
                {selectedArea.benefits.map((b, idx) => (
                  <div key={idx} className="flex items-center space-x-2.5 text-xs text-slate-300 font-sans">
                    <CheckCircle2 className="w-4 h-4 text-[#C99855] shrink-0" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <a
                href={`https://wa.me/${GGS_COMPANY_INFO.whatsapp}?text=${encodeURIComponent(`Olá! Gostaria de receber orientação sobre ${selectedArea.title}.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3.5 bg-gradient-to-r from-[#C99855] to-[#D69B50] text-[#0D1424] font-extrabold text-xs font-mono tracking-wider rounded-xl flex items-center justify-center space-x-2"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>FALAR SOBRE ESTA ÁREA</span>
              </a>

              <button
                onClick={() => setSelectedArea(null)}
                className="w-full sm:w-auto px-6 py-3.5 bg-[#172033] text-slate-300 font-bold text-xs font-mono rounded-xl hover:text-white"
              >
                FECHAR
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
