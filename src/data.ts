import { PracticeArea, CompanyStat, TeamHighlight } from './types';

export const GGS_COMPANY_INFO = {
  razaoSocial: 'Antunes e Novaes Advogados',
  nomeComercial: 'Antunes Novaes Advogados',
  posicionamento: 'Advocacia especializada, efetiva e personalizada',
  cnpj: '26.751.712/0001-36',
  atividadePrincipal: 'Serviços advocatícios',
  cidade: 'Serra Talhada',
  estado: 'PE',
  regiao: 'Sertão do Pajeú',
  enderecoCompleto: 'Praça Barão do Pajeú, 929, Nossa Senhora da Penha, Serra Talhada/PE, CEP 56903-420',
  whatsapp: '5587999467006',
  telefone: '(87) 99946-7006',
  emailContato: 'contato@antunesnovaes.com.br',
  site: 'antunesnovaes.com.br',
  instagram: '@antunesnovaesadv',
};

export const GGS_HERO_DATA = {
  tagline: 'ANTUNES NOVAES ADVOGADOS · SERRA TALHADA - PE',
  title: 'Orientação jurídica com clareza, proximidade e segurança',
  subtitle:
    'Atuação jurídica responsável, técnica e personalizada, com atenção às necessidades de cada cliente em todas as etapas do atendimento.',
  statsHighlight: [
    { value: '4', label: 'Áreas de atuação' },
    { value: 'Serra Talhada', label: 'Presença regional' },
    { value: 'Direto', label: 'Atendimento personalizado' },
  ],
};

export const GGS_ABOUT_TEXT = {
  title: 'Quem somos',
  leadText:
    'O Antunes Novaes Advogados é um escritório de advocacia sediado em Serra Talhada/PE, dedicado a oferecer orientação jurídica responsável, técnica e personalizada.',
  bodyText:
    'Atuamos com atenção às necessidades de cada cliente, buscando clareza, proximidade e segurança em cada etapa do atendimento. Nossa atuação parte de Serra Talhada e reúne conhecimento jurídico, escuta cuidadosa e acompanhamento direto.',
  quote:
    'Advocacia especializada, efetiva e personalizada.',
};

export const GGS_STATS_CARDS: CompanyStat[] = [
  {
    number: '4',
    label: 'Áreas de Atuação',
    sublabel: 'Atendimento jurídico especializado',
    description: 'Atuação nas áreas Previdenciária, Imobiliária, Pública e de Infraestrutura e Aduaneira.',
  },
  {
    number: '2',
    label: 'Frentes em Destaque',
    sublabel: 'Previdenciário e Imobiliário',
    description: 'Orientação em direitos perante o INSS e suporte jurídico para demandas relacionadas a imóveis.',
  },
  {
    number: '1:1',
    label: 'Atendimento Próximo',
    sublabel: 'Escuta e orientação direta',
    description: 'Cada demanda é analisada de forma individual, com comunicação clara ao longo do atendimento.',
  },
  {
    number: 'PE',
    label: 'Presença Regional',
    sublabel: 'Serra Talhada, Sertão do Pajeú',
    description: 'Escritório sediado no centro de Serra Talhada, com atendimento presencial e contato por WhatsApp.',
  },
];

export const GGS_TEAM_TEXT = {
  title: 'Equipe jurídica',
  subtitle:
    'Profissionais comprometidos com uma advocacia técnica, responsável e próxima, combinando conhecimento jurídico e atenção individual a cada demanda.',
  highlights: [
    {
      role: 'Sócio-administrador',
      title: 'José Paulo Antunes Novaes Cavalcanti',
      description: 'Integra a direção da sociedade e o atendimento jurídico do escritório.',
      iconName: 'Scale',
    },
    {
      role: 'Sócio',
      title: 'Renato Airton Vitório Inácio de Oliveira',
      description: 'Integra a sociedade e contribui para a atuação técnica da equipe.',
      iconName: 'BriefcaseBusiness',
    },
    {
      role: 'Advogado',
      title: 'Caio Novaes Antunes',
      description: 'Profissional associado à trajetória e à atuação jurídica do escritório.',
      iconName: 'Landmark',
    },
    {
      role: 'Advogada',
      title: 'Ayanna Dark Príncipe de Moura Santos Ferraz',
      description: 'Profissional vinculada à equipe jurídica do Antunes Novaes Advogados.',
      iconName: 'Users',
    },
  ] as TeamHighlight[],
};

export const GGS_SOLUTIONS_TEXT = {
  title: 'Áreas de atuação',
  subtitle:
    'Orientação jurídica responsável e personalizada em temas que impactam pessoas, patrimônio e relações com o poder público.',
};

export const GGS_PRACTICE_AREAS: PracticeArea[] = [
  {
    id: 'previdenciario',
    title: 'Direito Previdenciário',
    shortDesc: 'Orientação em benefícios previdenciários e direitos perante o INSS.',
    fullDesc: 'Análise individual de questões previdenciárias, documentação, elegibilidade e caminhos jurídicos relacionados a benefícios e direitos perante o INSS.',
    iconName: 'ShieldCheck',
    benefits: ['Análise individual da situação', 'Orientação documental clara', 'Acompanhamento responsável'],
    recommendedFor: ['Segurados do INSS', 'Aposentados e pensionistas', 'Pessoas em busca de orientação previdenciária'],
  },
  {
    id: 'imobiliario',
    title: 'Direito Imobiliário',
    shortDesc: 'Suporte jurídico em imóveis, financiamentos, contratos e distratos.',
    fullDesc: 'Orientação em demandas ligadas à aquisição de imóveis, financiamento imobiliário, análise de contratos, distratos e avaliação jurídica de riscos.',
    iconName: 'Building2',
    benefits: ['Mais segurança em contratos', 'Análise preventiva de riscos', 'Orientação em negociações e distratos'],
    recommendedFor: ['Compradores e proprietários', 'Famílias e investidores', 'Pessoas com demandas imobiliárias'],
  },
  {
    id: 'publico-infraestrutura',
    title: 'Direito Público e Infraestrutura',
    shortDesc: 'Assessoria em relações e demandas que envolvem o setor público e projetos de infraestrutura.',
    fullDesc: 'Orientação jurídica para situações relacionadas à administração pública e a projetos de infraestrutura, conforme as particularidades de cada demanda.',
    iconName: 'Landmark',
    benefits: ['Análise técnica do contexto', 'Orientação regulatória', 'Acompanhamento personalizado'],
    recommendedFor: ['Pessoas físicas e jurídicas', 'Agentes e fornecedores do setor público', 'Projetos de infraestrutura'],
  },
  {
    id: 'aduaneiro',
    title: 'Direito Aduaneiro',
    shortDesc: 'Orientação em questões relacionadas a operações e normas aduaneiras.',
    fullDesc: 'Assessoria jurídica para compreensão e condução de questões envolvendo operações, procedimentos e normas aduaneiras.',
    iconName: 'Ship',
    benefits: ['Leitura jurídica especializada', 'Orientação sobre procedimentos', 'Análise individual da operação'],
    recommendedFor: ['Importadores e exportadores', 'Empresas com operações internacionais', 'Profissionais com demandas aduaneiras'],
  },
];
