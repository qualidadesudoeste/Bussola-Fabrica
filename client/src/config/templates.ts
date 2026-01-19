/**
 * Configuração de Templates
 * 
 * Adicione, edite ou remova templates neste arquivo.
 * Os templates serão exibidos na página de Templates & Formulários.
 */

export interface Template {
  id: string;
  title: string;
  description: string;
  category: string;
  downloadUrl?: string;
  previewUrl?: string;
  icon?: string;
}

export const TEMPLATE_CATEGORIES = [
  "Maker Express",
  "Gestão de Projetos",
  "Qualidade",
  "Documentação",
  "Reuniões"
] as const;

export const TEMPLATES: Template[] = [
  // Maker Express
  {
    id: "kickoff",
    title: "KickOff",
    description: "Apresentação de abertura do projeto com visão geral, equipe e cronograma.",
    category: "Maker Express",
    downloadUrl: "https://docs.google.com/presentation/d/1PDHbnuWX6ZQV1KCw3sGJOslcKFXl61oqBKvBN2JvOn4/edit?usp=sharing",
    icon: "🚀"
  },
  {
    id: "aon",
    title: "Análise de Oportunidade de Negócio (AON)",
    description: "Documento para análise inicial de viabilidade e escopo do projeto.",
    category: "Maker Express",
    downloadUrl: "https://docs.google.com/document/d/1jdtSSC65AqrKBrUXE-vkbahljmrWBRaUEiS1bz-bWVc/edit?usp=sharing",
    icon: "💼"
  },
  {
    id: "maker-compass",
    title: "Maker Compass",
    description: "Documento que guia todo o projeto com visão geral, objetivos e diretrizes.",
    category: "Maker Express",
    downloadUrl: "https://docs.google.com/document/d/1-E4dRJgEJ5aPx3QQFrX2D4WeqtX6x1oFSosTY6gKHkg/edit?usp=sharing",
    icon: "🧭"
  },
  {
    id: "historia-usuario",
    title: "Histórias de Usuário",
    description: "Template para descrever funcionalidades do ponto de vista do usuário.",
    category: "Maker Express",
    downloadUrl: "https://docs.google.com/document/d/1DoN0LPrp5AkgV9oYuipcu67thPzmqQi9iZAMaoM4_Y0/edit?usp=sharing",
    icon: "📝"
  },
  {
    id: "status-report",
    title: "Status Report",
    description: "Apresentação de acompanhamento do progresso do projeto.",
    category: "Maker Express",
    downloadUrl: "https://docs.google.com/presentation/d/1tEI9n3rddYFrc39EGhkHJnkYNHaRoFTSP4SKUIfx-Mo/edit?usp=sharing",
    icon: "📊"
  },
  
  // Reuniões
  {
    id: "ata-reuniao",
    title: "Ata de Reunião",
    description: "Template para registro de decisões e ações de reuniões.",
    category: "Reuniões",
    downloadUrl: "https://docs.google.com/document/d/1tXhQvwPj9tbwtuy0u8MEPh-bqn0RDEgzjTGabJKs5tQ/edit?usp=sharing",
    icon: "📋"
  },
  
  // Qualidade
  {
    id: "evidencias-teste",
    title: "Evidências de Teste",
    description: "Documento para registro de evidências e resultados de testes.",
    category: "Qualidade",
    downloadUrl: "https://docs.google.com/document/d/1UXzRmWHqPlzrNfh4zB1XGDVjGacG-r52akV5Q0_zS9U/edit?usp=sharing",
    icon: "🧪"
  },
  
  // Gestão de Projetos
  {
    id: "plano-acao",
    title: "Plano de Ação",
    description: "Template para planejamento de ações corretivas e melhorias.",
    category: "Gestão de Projetos",
    downloadUrl: "https://docs.google.com/document/d/104N_2dEWsg2r4PrdbLYUPjxPgdI3H_1mI2OLx8PuIaM/edit?usp=sharing",
    icon: "✅"
  },
  
  // Documentação
  {
    id: "especificacao-requisitos",
    title: "Especificação de Requisitos",
    description: "Documento técnico com requisitos funcionais e não-funcionais.",
    category: "Documentação",
    downloadUrl: "#",
    icon: "📄"
  },
  {
    id: "manual-usuario",
    title: "Manual do Usuário",
    description: "Guia de uso do sistema para usuários finais.",
    category: "Documentação",
    downloadUrl: "#",
    icon: "📖"
  },
  {
    id: "documentacao-tecnica",
    title: "Documentação Técnica",
    description: "Documentação de arquitetura e implementação técnica.",
    category: "Documentação",
    downloadUrl: "#",
    icon: "⚙️"
  }
];

/**
 * Instruções para adicionar novos templates:
 * 
 * 1. Adicione um novo objeto ao array TEMPLATES
 * 2. Preencha todos os campos obrigatórios (id, title, description, category)
 * 3. Adicione o link do Google Drive/Docs em downloadUrl
 * 4. Escolha um emoji apropriado para o icon
 * 5. A categoria deve ser uma das opções em TEMPLATE_CATEGORIES
 * 
 * Exemplo:
 * {
 *   id: "meu-template",
 *   title: "Meu Template",
 *   description: "Descrição do template",
 *   category: "Maker Express",
 *   downloadUrl: "https://docs.google.com/...",
 *   icon: "📌"
 * }
 */
