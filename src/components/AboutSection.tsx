import React from 'react';
import { GGS_ABOUT_TEXT, GGS_COMPANY_INFO } from '../data';
import { MapPin, Calendar, CheckCircle2, Shield, Award, Scale } from 'lucide-react';
import GGSLogo from './GGSLogo';

export default function AboutSection() {
  return (
    <section className="relative py-20 sm:py-32 bg-transparent text-white overflow-hidden" id="quem-somos">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#C99855]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Side Visual Feature Card */}
          <div className="lg:col-span-5 relative order-2 lg:order-1">
            <div className="glass-law-card rounded-3xl p-8 sm:p-10 border border-[#C99855]/30 shadow-2xl relative space-y-6">
              
              <div className="flex items-center space-x-3 border-b border-white/10 pb-6">
                <div className="w-12 h-12 rounded-2xl bg-[#172033] border border-[#C99855]/30 flex items-center justify-center p-2">
                  <GGSLogo type="symbol" size="md" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white font-display">
                    {GGS_COMPANY_INFO.razaoSocial}
                  </h3>
                  <span className="text-xs font-mono text-[#C99855]">
                    CNPJ: {GGS_COMPANY_INFO.cnpj}
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-3 text-xs font-mono text-slate-300">
                  <MapPin className="w-4 h-4 text-[#C99855] shrink-0" />
                  <span>Sede em Serra Talhada-PE · Nossa Senhora da Penha</span>
                </div>
                <div className="flex items-center space-x-3 text-xs font-mono text-slate-300">
                  <Calendar className="w-4 h-4 text-[#C99855] shrink-0" />
                  <span>Atendimento presencial e contato direto por WhatsApp</span>
                </div>
                <div className="flex items-center space-x-3 text-xs font-mono text-slate-300">
                  <Award className="w-4 h-4 text-[#C99855] shrink-0" />
                  <span>Orientação para pessoas físicas e jurídicas</span>
                </div>
              </div>

              {/* Quote box */}
              <div className="p-4 bg-[#172033]/60 rounded-2xl border border-[#C99855]/20 italic text-xs text-slate-300 font-sans leading-relaxed">
                "{GGS_ABOUT_TEXT.quote}"
              </div>

            </div>
          </div>

          {/* Right Side Institutional Narrative */}
          <div className="lg:col-span-7 space-y-6 order-1 lg:order-2 text-center lg:text-left">
            
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 bg-[#172033] border border-[#C99855]/30 rounded-full">
              <span className="text-[10px] font-mono font-bold tracking-widest text-[#C99855] uppercase">
                CONHEÇA A NOSSA HISTÓRIA
              </span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-display tracking-tight leading-tight">
              {GGS_ABOUT_TEXT.title}
            </h2>

            <p className="text-base sm:text-lg text-slate-200 font-sans leading-relaxed font-semibold">
              {GGS_ABOUT_TEXT.leadText}
            </p>

            <p className="text-sm sm:text-base text-slate-400 font-sans leading-relaxed">
              {GGS_ABOUT_TEXT.bodyText}
            </p>

            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
              <div className="p-4 bg-[#172033]/50 border border-slate-800 rounded-2xl">
                <h4 className="text-sm font-bold text-white font-display flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#C99855]" />
                  Visão Estratégica
                </h4>
                <p className="text-xs text-slate-400 mt-1">
                  Soluções jurídicas alinhadas aos objetivos financeiros e comerciais dos empreendedores.
                </p>
              </div>

              <div className="p-4 bg-[#172033]/50 border border-slate-800 rounded-2xl">
                <h4 className="text-sm font-bold text-white font-display flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#C99855]" />
                  Segurança Jurídica
                </h4>
                <p className="text-xs text-slate-400 mt-1">
                  Atuação com forte pilar na prevenção de riscos e na proteção contínua do negócio.
                </p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
