import { GGS_TEAM_TEXT } from '../data';
import { BriefcaseBusiness, Landmark, Scale, Users } from 'lucide-react';

const icons = { Scale, BriefcaseBusiness, Landmark, Users };

export default function TeamSection() {
  return (
    <section className="relative py-20 sm:py-32 bg-transparent text-white overflow-hidden" id="equipe">
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-[#C99855]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <span className="text-[10px] font-mono tracking-[0.3em] text-[#C99855] uppercase block mb-2">
            PROFISSIONAIS · ANTUNES NOVAES
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-display tracking-tight">
            {GGS_TEAM_TEXT.title}
          </h2>
          <p className="text-sm sm:text-base text-slate-300 mt-4 font-sans leading-relaxed">
            {GGS_TEAM_TEXT.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {GGS_TEAM_TEXT.highlights.map((member) => {
            const Icon = icons[member.iconName as keyof typeof icons] ?? Scale;
            return (
              <article key={member.title} className="glass-law-card rounded-2xl p-7 border border-[#C99855]/25 shadow-xl">
                <div className="w-11 h-11 rounded-xl bg-[#172033] border border-[#C99855]/25 flex items-center justify-center text-[#C99855] mb-5">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#C99855]">{member.role}</span>
                <h3 className="mt-2 text-lg font-bold text-white font-display leading-snug">{member.title}</h3>
                <p className="mt-3 text-xs text-slate-400 font-sans leading-relaxed">{member.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
