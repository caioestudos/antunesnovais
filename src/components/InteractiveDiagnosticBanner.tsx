import React from 'react';
import { ShieldAlert, ArrowRight, CheckCircle, Scale, Building, Landmark } from 'lucide-react';

interface InteractiveDiagnosticBannerProps {
  onOpenDiagnostic: () => void;
}

export default function InteractiveDiagnosticBanner({ onOpenDiagnostic }: InteractiveDiagnosticBannerProps) {
  return (
    <section className="relative py-16 bg-transparent text-white overflow-hidden">
      {/* Decorative Gold Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[#C99855]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 z-10">
        <div className="glass-law-card rounded-3xl p-8 sm:p-12 border border-[#C99855]/40 shadow-[0_0_50px_rgba(201,152,85,0.1)] relative overflow-hidden group hover:border-[#C99855]/70 transition-all duration-500">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-4 text-center lg:text-left">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 bg-[#172033] border border-[#C99855]/40 rounded-full">
                <ShieldAlert className="w-4 h-4 text-[#C99855]" />
                <span className="text-[10px] font-mono font-bold tracking-widest text-[#C99855] uppercase">
                  TRIAGEM INICIAL DA DEMANDA
                </span>
              </div>

              <h3 className="text-2xl sm:text-4xl font-extrabold text-white font-display leading-tight tracking-tight">
                Precisa entender qual caminho jurídico seguir?
              </h3>

              <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
                Conte sua situação de forma objetiva e organize as informações iniciais para conversar com a equipe do escritório.
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2 text-xs font-mono text-slate-400">
                <span className="flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-[#C99855]" />
                  Atendimento com discrição
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-[#C99855]" />
                  Comunicação direta por WhatsApp
                </span>
              </div>
            </div>

            {/* Right Action Callouts */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              
              <button
                onClick={onOpenDiagnostic}
                className="w-full p-4 bg-[#172033] hover:bg-[#24334D] border border-[#C99855]/30 hover:border-[#C99855] rounded-2xl flex items-center justify-between text-left group/btn transition-all duration-300 shadow-lg"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-[#0D1424] border border-[#C99855]/30 flex items-center justify-center text-[#C99855]">
                    <Scale className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white font-display">Direito Previdenciário</h4>
                    <span className="text-[10px] text-slate-400 font-mono">Benefícios e direitos perante o INSS</span>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#C99855] group-hover/btn:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onOpenDiagnostic}
                className="w-full p-4 bg-[#172033] hover:bg-[#24334D] border border-[#C99855]/30 hover:border-[#C99855] rounded-2xl flex items-center justify-between text-left group/btn transition-all duration-300 shadow-lg"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-[#0D1424] border border-[#C99855]/30 flex items-center justify-center text-[#C99855]">
                    <Building className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white font-display">Direito Imobiliário</h4>
                    <span className="text-[10px] text-slate-400 font-mono">Imóveis, contratos e distratos</span>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#C99855] group-hover/btn:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onOpenDiagnostic}
                className="w-full p-4 bg-[#172033] hover:bg-[#24334D] border border-[#C99855]/30 hover:border-[#C99855] rounded-2xl flex items-center justify-between text-left group/btn transition-all duration-300 shadow-lg"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-[#0D1424] border border-[#C99855]/30 flex items-center justify-center text-[#C99855]">
                    <Landmark className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white font-display">Outras Demandas</h4>
                    <span className="text-[10px] text-slate-400 font-mono">Direito Público, Infraestrutura e Aduaneiro</span>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#C99855] group-hover/btn:translate-x-1 transition-transform" />
              </button>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
