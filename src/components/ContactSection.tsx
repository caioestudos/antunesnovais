import React, { useState } from 'react';
import { GGS_COMPANY_INFO } from '../data';
import { MapPin, Clock, Send, Sparkles } from 'lucide-react';
import GGSLogo from './GGSLogo';

export default function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      const msgText = `*Solicitação de atendimento - Antunes Novaes Advogados*\n\n*Nome:* ${name}\n*E-mail:* ${email}\n*Telefone:* ${phone}\n*Área:* ${subject}\n*Mensagem:* ${message}`;
      window.open(`https://wa.me/${GGS_COMPANY_INFO.whatsapp}?text=${encodeURIComponent(msgText)}`, '_blank');
      setSent(false);
      setName('');
      setEmail('');
      setPhone('');
      setSubject('');
      setMessage('');
    }, 1500);
  };

  return (
    <section className="relative py-20 sm:py-32 bg-transparent border-t border-[#C99855]/15 overflow-hidden" id="contato">
      {/* Background Orbs */}
      <div className="absolute top-1/4 right-10 w-96 h-96 bg-[#C99855]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Official Corporate Location & Details */}
          <div className="lg:col-span-5 space-y-8 text-white">
            
            <div>
              <span className="text-[10px] font-mono tracking-[0.3em] text-[#C99855] uppercase block mb-2">
                ATENDIMENTO & LOCALIZAÇÃO DA SEDE
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight">
                Fale com o Antunes Novaes
              </h2>
              <p className="text-sm text-slate-400 font-sans mt-3 leading-relaxed">
                Agende uma consulta presencial em Serra Talhada ou envie sua demanda diretamente pelo WhatsApp.
              </p>
            </div>

            {/* Official Registration Block */}
            <div className="glass-law-card rounded-2xl p-6 border border-[#C99855]/30 space-y-4">
              <div className="flex items-start space-x-3">
                <div className="shrink-0 mt-0.5">
                  <GGSLogo type="symbol" size="sm" />
                </div>
                <div>
                  <h4 className="text-xs font-mono font-bold text-[#C99855] uppercase tracking-wider">
                    RAZÃO SOCIAL
                  </h4>
                  <p className="text-sm font-bold text-white mt-0.5">
                    {GGS_COMPANY_INFO.razaoSocial}
                  </p>
                  <p className="text-xs font-mono text-slate-400 mt-0.5">
                    CNPJ: {GGS_COMPANY_INFO.cnpj}
                  </p>
                  <p className="text-xs text-slate-400 font-sans mt-0.5">
                    Atividade: {GGS_COMPANY_INFO.atividadePrincipal}
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3 pt-3 border-t border-white/10">
                <MapPin className="w-5 h-5 text-[#C99855] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-mono font-bold text-[#C99855] uppercase tracking-wider">
                    ENDEREÇO DA SEDE
                  </h4>
                  <p className="text-xs text-slate-300 font-sans mt-1 leading-relaxed">
                    {GGS_COMPANY_INFO.enderecoCompleto}
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3 pt-3 border-t border-white/10">
                <Clock className="w-5 h-5 text-[#C99855] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-mono font-bold text-[#C99855] uppercase tracking-wider">AGENDAMENTO</h4>
                  <p className="text-xs text-slate-300 font-sans mt-1">Consulte a disponibilidade diretamente pelo WhatsApp.</p>
                </div>
              </div>
            </div>

            {/* Google Maps Preview Embed / External Link */}
            <div className="rounded-2xl overflow-hidden border border-[#C99855]/20 relative group shadow-xl">
              <iframe
                title="Sede do Antunes Novaes Advogados em Serra Talhada"
                src={`https://www.google.com/maps?q=${encodeURIComponent(GGS_COMPANY_INFO.enderecoCompleto)}&output=embed`}
                width="100%"
                height="220"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) contrast(120%)' }}
                allowFullScreen={false}
                loading="lazy"
              />
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(GGS_COMPANY_INFO.enderecoCompleto)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all flex items-center justify-center text-xs font-mono font-bold text-[#C99855] uppercase tracking-wider gap-2 opacity-0 group-hover:opacity-100 backdrop-blur-xs"
              >
                <MapPin className="w-4 h-4" />
                <span>ABRIR NO GOOGLE MAPS</span>
              </a>
            </div>

          </div>

          {/* Right Column: Contact Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="glass-law-card rounded-3xl p-8 sm:p-10 border border-[#C99855]/30 shadow-2xl relative">
              
              <h3 className="text-xl font-extrabold text-white font-display mb-2">
                Solicitar Atendimento Jurídico Personalizado
              </h3>
              <p className="text-xs text-slate-400 font-sans mb-6">
                Conte resumidamente sua necessidade. Ao enviar, você será direcionado ao WhatsApp do escritório.
              </p>

              {sent ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-[#C99855]/20 border border-[#C99855] flex items-center justify-center text-[#C99855] mx-auto animate-pulse">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-bold text-white font-display">Mensagem Registrada!</h4>
                  <p className="text-xs text-slate-300 font-sans">
                    Você está sendo redirecionado para o WhatsApp do Antunes Novaes Advogados.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] font-mono text-[#C99855] uppercase block mb-1 font-bold">
                        Seu nome
                      </label>
                      <input
                        required
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Digite seu nome completo"
                        className="w-full px-4 py-3 bg-[#172033] border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 focus:border-[#C99855] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-mono text-[#C99855] uppercase block mb-1 font-bold">
                        Endereço de E-mail
                      </label>
                      <input
                        required
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="ex. seuemail@exemplo.com"
                        className="w-full px-4 py-3 bg-[#172033] border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 focus:border-[#C99855] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] font-mono text-[#C99855] uppercase block mb-1 font-bold">
                        Telefone / WhatsApp
                      </label>
                      <input
                        required
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="(87) 99999-9999"
                        className="w-full px-4 py-3 bg-[#172033] border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 focus:border-[#C99855] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-mono text-[#C99855] uppercase block mb-1 font-bold">
                        Área de Interesse
                      </label>
                      <select
                        required
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="w-full px-4 py-3 bg-[#172033] border border-slate-700 rounded-xl text-xs text-white focus:border-[#C99855] focus:outline-none"
                      >
                        <option value="">Selecione o assunto</option>
                        <option value="Direito Previdenciário">Direito Previdenciário</option>
                        <option value="Direito Imobiliário">Direito Imobiliário</option>
                        <option value="Direito Público e Infraestrutura">Direito Público e Infraestrutura</option>
                        <option value="Direito Aduaneiro">Direito Aduaneiro</option>
                        <option value="Outro assunto">Outro assunto</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-mono text-[#C99855] uppercase block mb-1 font-bold">
                      Descreva resumidamente sua demanda
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Conte, em poucas palavras, como a equipe pode orientar você..."
                      className="w-full px-4 py-3 bg-[#172033] border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 focus:border-[#C99855] focus:outline-none resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-gradient-to-r from-[#C99855] via-[#D69B50] to-[#C99855] text-[#0D1424] font-extrabold text-xs font-mono tracking-widest uppercase rounded-xl hover:shadow-[0_0_25px_rgba(201,152,85,0.4)] transition-all flex items-center justify-center space-x-2 cursor-pointer shadow-lg"
                  >
                    <Send className="w-4 h-4" />
                    <span>ENVIAR PELO WHATSAPP</span>
                  </button>

                </form>
              )}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
