import React from 'react';
import GGSLogo from './GGSLogo';
import { GGS_COMPANY_INFO } from '../data';
import { ArrowUp, Sparkles, MapPin, Phone, Mail, MessageCircle, Globe2, Instagram } from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenSplash?: () => void;
}

export default function Footer({ onNavigate, onOpenSplash }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-transparent border-t border-[#C99855]/30 text-slate-400 font-sans relative z-10">
      
      {/* Top Gold Gradient Glow Bar */}
      <div className="h-1 w-full bg-gradient-to-r from-transparent via-[#C99855] to-transparent opacity-60" />

      {/* Upper Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          
          {/* Col 1: Brand & Positioning */}
          <div className="md:col-span-5 space-y-4">
            <div onClick={scrollToTop} className="cursor-pointer">
              <GGSLogo variant="gold" size="lg" showSubtext={true} />
            </div>

            <p className="text-xs text-slate-300 max-w-sm leading-relaxed mt-4 font-sans">
              Advocacia especializada, efetiva e personalizada, com orientação responsável e atendimento próximo em Serra Talhada/PE.
            </p>

            <div className="space-y-2 pt-2 text-xs font-mono text-slate-300">
              <div className="flex items-center space-x-2.5">
                <MapPin className="w-4 h-4 text-[#C99855] shrink-0" />
                <span>Serra Talhada-PE · Nossa Senhora da Penha</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-[#C99855] shrink-0" />
                <span>Atendimento: {GGS_COMPANY_INFO.telefone}</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-[#C99855] shrink-0" />
                <a href={`mailto:${GGS_COMPANY_INFO.emailContato}`} className="hover:text-[#C99855] transition-colors">{GGS_COMPANY_INFO.emailContato}</a>
              </div>
              <div className="flex items-center space-x-2.5">
                <Globe2 className="w-4 h-4 text-[#C99855] shrink-0" />
                <a href={`https://${GGS_COMPANY_INFO.site}`} target="_blank" rel="noopener noreferrer" className="hover:text-[#C99855] transition-colors">{GGS_COMPANY_INFO.site}</a>
              </div>
              <div className="flex items-center space-x-2.5">
                <Instagram className="w-4 h-4 text-[#C99855] shrink-0" />
                <a href="https://www.instagram.com/antunesnovaesadv/" target="_blank" rel="noopener noreferrer" className="hover:text-[#C99855] transition-colors">{GGS_COMPANY_INFO.instagram}</a>
              </div>
            </div>

            {onOpenSplash && (
              <button
                onClick={onOpenSplash}
                className="mt-2 text-xs font-mono text-slate-400 hover:text-[#C99855] underline transition-colors flex items-center space-x-1.5 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#C99855]" />
                <span>Rever apresentação</span>
              </button>
            )}
          </div>

          {/* Col 2: Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-mono font-bold text-[#C99855] uppercase tracking-widest border-b border-slate-800 pb-2">
              NAVEGAÇÃO INSTITUCIONAL
            </h4>
            <ul className="space-y-2.5 text-xs font-mono">
              <li>
                <button onClick={() => onNavigate('hero')} className="hover:text-[#C99855] transition-colors cursor-pointer flex items-center gap-1.5">
                  <span className="text-[#C99855]">•</span> Início
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('quem-somos')} className="hover:text-[#C99855] transition-colors cursor-pointer flex items-center gap-1.5">
                  <span className="text-[#C99855]">•</span> Quem Somos
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('numeros')} className="hover:text-[#C99855] transition-colors cursor-pointer flex items-center gap-1.5">
                  <span className="text-[#C99855]">•</span> Diferenciais
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('solucoes')} className="hover:text-[#C99855] transition-colors cursor-pointer flex items-center gap-1.5">
                  <span className="text-[#C99855]">•</span> Áreas de Atuação
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('equipe')} className="hover:text-[#C99855] transition-colors cursor-pointer flex items-center gap-1.5">
                  <span className="text-[#C99855]">•</span> Equipe
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contato')} className="hover:text-[#C99855] transition-colors cursor-pointer flex items-center gap-1.5">
                  <span className="text-[#C99855]">•</span> Contato
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Formal Registration Details */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-mono font-bold text-[#C99855] uppercase tracking-widest border-b border-slate-800 pb-2">
              DADOS EMPRESARIAIS
            </h4>
            <div className="space-y-2 text-xs font-sans">
              <p className="font-bold text-white text-sm font-display">
                {GGS_COMPANY_INFO.razaoSocial}
              </p>
              <p className="font-mono text-[#C99855]">
                CNPJ: {GGS_COMPANY_INFO.cnpj}
              </p>
              <p className="text-slate-400 leading-relaxed text-[11px]">
                {GGS_COMPANY_INFO.enderecoCompleto}
              </p>
              <div className="pt-2">
                <a
                  href={`https://wa.me/${GGS_COMPANY_INFO.whatsapp}?text=${encodeURIComponent('Olá! Gostaria de falar com a equipe do Antunes Novaes Advogados.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-[#C99855] via-[#F3D6A5] to-[#A97032] text-[#0D1424] font-extrabold text-[11px] font-mono tracking-wider rounded-lg shadow-lg hover:scale-[1.02] transition-transform"
                >
                  <MessageCircle className="w-3.5 h-3.5 fill-current" />
                  <span>ATENDIMENTO WHATSAPP</span>
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800/80 bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-[10px] text-slate-500 text-center sm:text-left">
            ANTUNES NOVAES ADVOGADOS © {new Date().getFullYear()}. TODOS OS DIREITOS RESERVADOS. SERRA TALHADA-PE.
          </p>

          <button
            onClick={scrollToTop}
            className="p-2.5 bg-[#172033] border border-[#C99855]/30 text-[#C99855] hover:bg-[#C99855] hover:text-[#0D1424] rounded-xl transition-all cursor-pointer shadow-md"
            title="Voltar ao Topo"
            aria-label="Voltar ao Topo"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>

    </footer>
  );
}
