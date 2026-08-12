import React, { useState } from 'react';
import { Shield, CheckCircle2, AlertTriangle, X, Send, Sparkles } from 'lucide-react';
import { GGS_COMPANY_INFO } from '../data';
import GGSLogo from './GGSLogo';

interface DiagnosticModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function DiagnosticModal({ isOpen, onClose }: DiagnosticModalProps) {
  const [step, setStep] = useState(1);
  const [requestType, setRequestType] = useState('');
  const [servicePreference, setServicePreference] = useState('');
  const [selectedRisks, setSelectedRisks] = useState<string[]>([]);
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const riskOptions = [
    { id: 'beneficios-inss', label: 'Benefícios previdenciários e direitos perante o INSS' },
    { id: 'imoveis', label: 'Compra, financiamento ou outra demanda relacionada a imóvel' },
    { id: 'contratos-distratos', label: 'Análise de contrato ou distrato imobiliário' },
    { id: 'direito-publico', label: 'Questão relacionada ao setor público ou infraestrutura' },
    { id: 'aduaneiro', label: 'Operação, procedimento ou norma aduaneira' },
    { id: 'outro', label: 'Outro assunto jurídico' },
  ];

  const toggleRisk = (id: string) => {
    setSelectedRisks((prev) =>
      prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      // Create WhatsApp message string
      const risksText = selectedRisks.join(', ');
      const msg = `*Solicitação de atendimento - Antunes Novaes Advogados*\n\n*Nome:* ${contactName}\n*Tipo de demanda:* ${requestType}\n*Preferência:* ${servicePreference}\n*Assuntos:* ${risksText}\n*Telefone:* ${contactPhone}\n*E-mail:* ${contactEmail}`;
      window.open(`https://wa.me/${GGS_COMPANY_INFO.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank');
      setSubmitted(false);
      setStep(1);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-300">
      <div className="relative w-full max-w-xl bg-[#0D1424] border border-[#C99855]/40 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 text-white max-h-[90vh] overflow-y-auto">
        
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 bg-[#172033] hover:bg-[#24334D] rounded-full text-slate-300 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center space-x-3 border-b border-white/10 pb-5">
          <div className="w-12 h-12 rounded-2xl bg-[#172033] border border-[#C99855]/30 flex items-center justify-center p-2">
            <GGSLogo type="symbol" size="md" />
          </div>
          <div>
            <span className="text-[10px] font-mono tracking-widest text-[#C99855] uppercase block">
              ANTUNES NOVAES ADVOGADOS
            </span>
            <h3 className="text-xl font-extrabold text-white font-display">
              Conte sua demanda
            </h3>
          </div>
        </div>

        {submitted ? (
          <div className="py-12 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-[#C99855]/20 border border-[#C99855] flex items-center justify-center text-[#C99855] mx-auto animate-bounce">
              <Sparkles className="w-7 h-7" />
            </div>
            <h4 className="text-xl font-bold text-white font-display">Informações organizadas!</h4>
            <p className="text-xs text-slate-300 font-sans max-w-sm mx-auto">
              Você está sendo redirecionado para o WhatsApp do escritório para iniciar o atendimento.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Step 1: Segment & Company size */}
            <div className="space-y-4">
              <div>
                <label className="text-xs font-mono text-[#C99855] uppercase block mb-1.5 font-bold">
                  1. Como você se identifica nesta demanda?
                </label>
                <input
                  required
                  type="text"
                  value={requestType}
                  onChange={(e) => setRequestType(e.target.value)}
                  placeholder="ex. Pessoa física, empresa, profissional autônomo..."
                  className="w-full px-4 py-3 bg-[#172033] border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 focus:border-[#C99855] focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-mono text-[#C99855] uppercase block mb-1.5 font-bold">
                  2. Como prefere ser atendido?
                </label>
                <select
                  required
                  value={servicePreference}
                  onChange={(e) => setServicePreference(e.target.value)}
                  className="w-full px-4 py-3 bg-[#172033] border border-slate-700 rounded-xl text-xs text-white focus:border-[#C99855] focus:outline-none"
                >
                  <option value="">Selecione uma opção</option>
                  <option value="Presencial em Serra Talhada">Presencial em Serra Talhada</option>
                  <option value="Contato inicial por WhatsApp">Contato inicial por WhatsApp</option>
                </select>
              </div>

              {/* Step 2: Risk Checklist */}
              <div>
                <label className="text-xs font-mono text-[#C99855] uppercase block mb-2 font-bold">
                  3. Selecione os assuntos relacionados à sua demanda:
                </label>
                <div className="space-y-2">
                  {riskOptions.map((risk) => {
                    const isChecked = selectedRisks.includes(risk.id);
                    return (
                      <div
                        key={risk.id}
                        onClick={() => toggleRisk(risk.id)}
                        className={`p-3 rounded-xl border text-xs cursor-pointer flex items-center space-x-3 transition-all ${
                          isChecked
                            ? 'bg-[#172033] border-[#C99855] text-white'
                            : 'bg-[#172033]/40 border-slate-800 text-slate-400 hover:border-slate-700'
                        }`}
                      >
                        <div
                          className={`w-4 h-4 rounded border flex items-center justify-center ${
                            isChecked ? 'bg-[#C99855] border-[#C99855] text-[#0D1424]' : 'border-slate-600'
                          }`}
                        >
                          {isChecked && <CheckCircle2 className="w-3.5 h-3.5" />}
                        </div>
                        <span className="font-sans">{risk.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: Contact Details */}
              <div className="pt-2 border-t border-white/10 space-y-3">
                <label className="text-xs font-mono text-[#C99855] uppercase block font-bold">
                  4. Seus dados para contato:
                </label>

                <input
                  required
                  type="text"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="Seu Nome Completo"
                  className="w-full px-4 py-2.5 bg-[#172033] border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 focus:border-[#C99855] focus:outline-none"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    required
                    type="tel"
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    placeholder="WhatsApp com DDD"
                    className="w-full px-4 py-2.5 bg-[#172033] border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 focus:border-[#C99855] focus:outline-none"
                  />

                  <input
                    required
                    type="email"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder="Seu E-mail Profissional"
                    className="w-full px-4 py-2.5 bg-[#172033] border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 focus:border-[#C99855] focus:outline-none"
                  />
                </div>
              </div>

            </div>

            <button
              type="submit"
              className="w-full py-4 bg-gradient-to-r from-[#C99855] via-[#D69B50] to-[#C99855] text-[#0D1424] font-extrabold text-xs font-mono tracking-widest uppercase rounded-xl hover:shadow-[0_0_25px_rgba(201,152,85,0.4)] transition-all flex items-center justify-center space-x-2 cursor-pointer shadow-lg"
            >
              <Send className="w-4 h-4" />
              <span>ENVIAR INFORMAÇÕES PELO WHATSAPP</span>
            </button>

          </form>
        )}

      </div>
    </div>
  );
}
