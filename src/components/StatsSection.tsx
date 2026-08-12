import React from 'react';
import { GGS_STATS_CARDS } from '../data';
import { ShieldCheck, Award, Building, Users } from 'lucide-react';

export default function StatsSection() {
  const icons = [Users, Building, Award, ShieldCheck];

  return (
    <section className="relative py-16 sm:py-24 bg-transparent border-y border-[#C99855]/15 overflow-hidden" id="numeros">
      {/* Background Decorative Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,152,85,0.04)_0,transparent_70%)] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="text-[10px] font-mono tracking-[0.3em] text-[#C99855] uppercase block mb-2">
            DIFERENCIAIS · ANTUNES NOVAES ADVOGADOS
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-display tracking-tight">
            Nossos Números
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-4 font-sans leading-relaxed">
            Técnica, proximidade e comunicação clara para orientar cada demanda com responsabilidade.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {GGS_STATS_CARDS.map((stat, idx) => {
            const IconComp = icons[idx % icons.length];
            return (
              <div
                key={stat.label}
                className="glass-law-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between hover:border-[#C99855]/40 transition-all duration-300 group"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#172033] border border-[#C99855]/20 flex items-center justify-center text-[#C99855] mb-6 group-hover:scale-110 transition-transform">
                    <IconComp className="w-6 h-6" />
                  </div>
                  
                  <span className="text-4xl sm:text-5xl font-black text-white font-display tracking-tight block gold-text">
                    {stat.number}
                  </span>
                  
                  <h3 className="text-base font-bold text-slate-100 font-display mt-2">
                    {stat.label}
                  </h3>
                  
                  <span className="text-[11px] font-mono text-[#C99855] font-semibold block mt-1 uppercase tracking-wider">
                    {stat.sublabel}
                  </span>

                  <p className="text-xs text-slate-400 font-sans mt-3 leading-relaxed">
                    {stat.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
