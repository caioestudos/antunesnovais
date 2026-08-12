export interface PracticeArea {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  benefits: string[];
  recommendedFor: string[];
}

export interface CompanyStat {
  number: string;
  label: string;
  sublabel: string;
  description: string;
}

export interface TeamHighlight {
  role: string;
  title: string;
  description: string;
  iconName: string;
}

export interface LegalDiagnosticOption {
  id: string;
  title: string;
  description: string;
  riskLevel: 'Baixo' | 'Médio' | 'Alto';
  category: string;
}

export interface ClientTestimonial {
  id: string;
  clientName: string;
  companyName: string;
  segment: string;
  quote: string;
  yearPartner: string;
}
