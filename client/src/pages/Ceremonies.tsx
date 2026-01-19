import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Clock, Users, Target, AlertCircle, CheckCircle, Video, FileText, Layers, TrendingUp, MessageSquare, RotateCcw, ArrowLeft, Home } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";

interface Ceremony {
  id: string;
  title: string;
  icon: any;
  duration: string;
  participants: string;
  frequency: string;
  description: string;
  objectives: Array<{ title: string; description: string }>;
  flow: Array<{ title: string; description: string; details?: string[] }>;
  responsibilities?: Array<{ role: string; tasks: string[] }>;
  warnings: string[];
  additionalInfo?: string;
}

const ceremonies: Ceremony[] = [
  {
    id: "daily-e",
    title: "Daily-E (Daily Interna)",
    icon: MessageSquare,
    duration: "Máximo de 15 minutos",
    participants: "Todo o time de desenvolvimento (GP, LT, Devs, QA)",
    frequency: "Diariamente, preferencialmente no mesmo horário",
    description: "A Daily-E (Daily Interna) é uma reunião diária e rápida realizada pela equipe de desenvolvimento para sincronizar o trabalho, identificar impedimentos e garantir o progresso contínuo da sprint.",
    objectives: [
      { title: "Sincronização do Time", description: "Alinhar todos os membros sobre o progresso e próximos passos" },
      { title: "Identificação de Impedimentos", description: "Detectar bloqueios e problemas rapidamente" },
      { title: "Transparência", description: "Visibilidade completa do andamento da sprint" },
      { title: "Colaboração", description: "Promover ajuda mútua entre membros do time" }
    ],
    flow: [
      { title: "O que fiz ontem?", description: "Relato breve das atividades concluídas no dia anterior" },
      { title: "O que farei hoje?", description: "Plano de trabalho para o dia atual" },
      { title: "Há algum impedimento?", description: "Bloqueios, dúvidas ou problemas que impedem o progresso" }
    ],
    responsibilities: [
      { role: "GP", tasks: ["Facilitar a reunião e garantir que seja realizada diariamente", "Manter o foco e respeitar o time-box de 15 minutos", "Anotar impedimentos reportados para resolução posterior"] },
      { role: "Líder Técnico", tasks: ["Eventualmente pode conduzir a Daily-E", "Identificar dependências técnicas entre tarefas", "Apoiar na resolução de impedimentos técnicos"] },
      { role: "Devs e QA", tasks: ["Participar ativamente respondendo às três perguntas", "Ser objetivo e transparente sobre o progresso", "Reportar impedimentos imediatamente"] }
    ],
    warnings: [
      "A daily NÃO deve se tornar uma reunião de solução de problemas; problemas identificados devem ser tratados separadamente",
      "O foco deve ser clareza e objetividade, evitando conversas paralelas",
      "Se um membro da equipe estiver ausente, deve informar previamente sua atualização via ferramenta de gestão",
      "Discussões detalhadas devem ocorrer APÓS a daily, com os envolvidos diretamente"
    ],
    additionalInfo: "O GP pode avaliar a eficiência da daily observando: tempo médio de duração (≤15min), frequência de participação (100%) e evolução na resolução de impedimentos."
  },
  {
    id: "daily-c",
    title: "Daily-C (Daily com Cliente)",
    icon: Video,
    duration: "Máximo de 15 minutos",
    participants: "Equipe completa + Cliente",
    frequency: "Diariamente, horário acordado com cliente",
    description: "A Daily-C é uma reunião diária com o cliente para apresentar o trabalho realizado no período e possibilitar validação parcial, mesmo em ambiente de desenvolvimento. Promove transparência total e alinhamento contínuo.",
    objectives: [
      { title: "Transparência Total", description: "Cliente acompanha diariamente o progresso do projeto" },
      { title: "Validação Contínua", description: "Possibilidade de validar funcionalidades parcialmente desenvolvidas" },
      { title: "Feedback Rápido", description: "Ajustes e correções de rota podem ser feitos imediatamente" },
      { title: "Bloqueio de Agenda", description: "Horário fixo fortalece cultura do time e garante disponibilidade" }
    ],
    flow: [
      { title: "Apresentação do Trabalho", description: "A equipe apresenta o trabalho realizado no período, demonstrando funcionalidades desenvolvidas mesmo em ambiente de desenvolvimento", details: ["Toda a equipe deve participar", "GP garante realização, pode ser conduzida pelo LT"] },
      { title: "Validação Parcial", description: "Cliente usa e valida diretamente na base de desenvolvimento, confirmando se a entrega está coerente com sua necessidade e com o documento de requisitos (HU)" },
      { title: "Escopo Apresentado", description: "Ainda que funcionalidade não esteja completa, a Daily-C deve ser realizada, apresentando o escopo no estado atual" }
    ],
    responsibilities: [
      { role: "GP/LT", tasks: ["Lembrar ao cliente o objetivo do encontro", "Deixar claro que não é entrega definitiva, mas validação parcial", "Relevantar que erros podem ocorrer quando funcionalidade estiver incompleta"] },
      { role: "Cliente", tasks: ["Utilizar efetivamente o sistema para confirmar aderência", "Confirmar alinhamento com documento de requisitos (HU)", "Refinar requisitos/cards para dias seguintes quando houver dúvidas"] }
    ],
    warnings: [
      "NÃO há necessidade de gerar nova versão diariamente - cliente acessa base de desenvolvimento",
      "Cliente deve UTILIZAR o sistema, não apenas ouvir apresentação",
      "Para otimizar tempo, discutir somente o card a ser executado naquele dia",
      "Mudanças na HU devem ser aprovadas formalmente via email e anexadas no diretório do projeto"
    ],
    additionalInfo: "Horário deve ser fixo todos os dias para fortalecer cultura e garantir bloqueio de agenda."
  },
  {
    id: "sprint-planning",
    title: "Sprint Planning",
    icon: Layers,
    duration: "Proporcional ao tamanho da sprint (2-4 horas)",
    participants: "GP, LT, Devs, Analista de Requisitos, QA (quando necessário)",
    frequency: "No início de cada sprint",
    description: "O Sprint Planning é a cerimônia onde o time planeja o trabalho a ser realizado na próxima sprint. Define objetivo da sprint, seleciona itens do backlog e estima esforço necessário.",
    objectives: [
      { title: "Definir Objetivo", description: "Estabelecer meta clara e alcançável para a sprint" },
      { title: "Selecionar Itens", description: "Escolher Histórias de Usuário priorizadas do backlog" },
      { title: "Estimar Esforço", description: "Calcular pontos de função ou horas técnicas via Planning Poker" },
      { title: "Comprometimento", description: "Time se compromete com escopo realista e alcançável" }
    ],
    flow: [
      { title: "Pré-Planning", description: "Líder Técnico cria cards no SIG com base nas HU aprovadas", details: ["Quebrar histórias grandes em tarefas menores", "Adicionar descrições técnicas e critérios de aceitação", "Preparar ambiente para estimativa"] },
      { title: "Definição do Objetivo", description: "GP e time definem objetivo principal da sprint alinhado com prioridades do cliente" },
      { title: "Seleção de Itens", description: "Time seleciona HU priorizadas que serão trabalhadas na sprint" },
      { title: "Planning Poker", description: "Time estima esforço de cada card em pontos de função ou horas", details: ["Cada membro vota simultaneamente com cartas numeradas", "Discussão quando há divergência significativa", "Consenso após discussão técnica", "Estimativas registradas no SIG"] },
      { title: "Cálculo de Capacidade", description: "Time calcula capacidade disponível considerando férias, feriados, reuniões" },
      { title: "Comprometimento", description: "Time se compromete com conjunto de itens selecionados com carga realista" }
    ],
    warnings: [
      "Não sobrecarregar a sprint - considerar capacidade real do time",
      "Planning Poker deve ter participação de TODOS os desenvolvedores",
      "Histórias muito grandes devem ser quebradas antes do planning",
      "Considerar tempo para testes, code review e imprevistos"
    ],
    additionalInfo: "Meta de produtividade: 10 pontos de função por dia por desenvolvedor. Usar como referência para calcular capacidade da sprint."
  },
  {
    id: "sprint-review",
    title: "Sprint Review (Aceite da Sprint)",
    icon: CheckCircle,
    duration: "1 a 2 horas (depende do tamanho da sprint)",
    participants: "Cliente, GP, LT, Devs, Analista de Requisitos (quando houver)",
    frequency: "Ao final de cada sprint",
    description: "A Sprint Review é uma reunião crítica que se realiza ao final de cada Sprint para revisar o trabalho completado e apresentá-lo ao Cliente, incluindo os Analistas de Requisitos.",
    objectives: [
      { title: "Demonstração", description: "Apresentar funcionalidades desenvolvidas na sprint ao cliente" },
      { title: "Feedback", description: "Receber feedback valioso para direcionar futuras sprints" },
      { title: "Validação", description: "Garantir que produto está alinhado com expectativas do cliente" },
      { title: "Aceite Formal", description: "Obter aprovação formal do cliente via Termo de Aceite" }
    ],
    flow: [
      { title: "Agendamento", description: "GP envia email formalizando entrega e agendando reunião imediatamente após final da sprint" },
      { title: "Anexo no SIG", description: "GP anexa documentação de aceite enviada para cliente e atualiza status da sprint" },
      { title: "Demonstração", description: "LT demonstra e discute funcionalidades entregues usando Histórias de Usuário aprovadas como referência" },
      { title: "Feedback do Cliente", description: "Time coleta feedback sobre o que foi apresentado para influenciar próximas sprints" },
      { title: "Discussões Futuras", description: "Clarificações sobre requisitos futuros e ajustes baseados no feedback" },
      { title: "Documentação", description: "GP elabora Ata de Reunião (F-TECHPULSE-17 01)", details: ["Reuniões devem ser preferencialmente gravadas com autorização prévia do cliente"] },
      { title: "Termo de Aceite", description: "Principal documento onde cliente atesta aprovação do recebimento adequado do incremento", details: ["Anexar Termo de Aceite para assinatura", "Prazo recomendado: 5 dias para homologação", "Copiar principais interessados incluindo setor comercial", "Aceitação tácita após prazo se cliente não retornar"] },
      { title: "Documentos Comprobatórios", description: "Aceite deve estar acompanhado de FPA com contagem de pontos de função, Documento de requisitos e demais artefatos exigidos por contrato" }
    ],
    responsibilities: [
      { role: "GP", tasks: ["Facilitar sessão e garantir agenda", "Mediar eventual divergência", "Garantir elaboração de Ata de Reunião", "Enviar email formalizando entrega com link, artefatos e solicitação de homologação", "Anexar documentação assinada para analista de processos", "Anexar no SIG documentação assinada e atualizar status final da sprint"] },
      { role: "LT", tasks: ["Atuar como principal apresentador demonstrando funcionalidades"] },
      { role: "Cliente", tasks: ["Fornecer feedback sobre itens entregues e planos para próximas sprints"] }
    ],
    warnings: [
      "Mudanças significativas no produto ou backlog devem ser validadas e formalizadas via email",
      "GP deve identificar e garantir que documentação exigida no contrato esteja completamente atendida",
      "Importante copiar principais interessados no projeto, incluindo setor comercial"
    ],
    additionalInfo: "Duração recomendada: 1 a 2 horas dependendo do tamanho da Sprint e complexidade dos itens revisados."
  },
  {
    id: "retrospectiva",
    title: "Retrospectiva",
    icon: RotateCcw,
    duration: "45 minutos a 1 hora",
    participants: "GP, Analista de Requisitos (se houver), todos os membros do time de desenvolvimento",
    frequency: "Ao final de cada sprint",
    description: "A Retrospectiva é uma reunião essencial que ocorre ao final de cada Sprint para proporcionar ao time a oportunidade de refletir sobre o período passado e identificar oportunidades de melhoria. É prática fundamental para promover melhoria contínua, colaboração e eficiência.",
    objectives: [
      { title: "Reflexão", description: "Refletir sobre processos e produtos da sprint passada" },
      { title: "Identificação de Melhorias", description: "Identificar oportunidades de melhoria contínua" },
      { title: "Colaboração", description: "Promover ambiente seguro para discussão aberta" },
      { title: "Ações Concretas", description: "Definir ações específicas e mensuráveis para próxima sprint" }
    ],
    flow: [
      { title: "Agendamento", description: "Reunião agendada para final de cada Sprint, preferencialmente no mesmo horário e local" },
      { title: "Revisão do Sprint", description: "Começa com revisão rápida dos objetivos e funcionalidades concluídas (HU)" },
      { title: "Coleta de Feedback", description: "Técnicas como 'O que foi bom?', 'O que pode ser melhorado?', 'Como podemos melhorar?'", details: ["Cada membro contribui com suas observações"] },
      { title: "Identificação de Ações", description: "Identifique ações concretas para resolver problemas e melhorar processo", details: ["Ações devem ser específicas, mensuráveis e atribuídas a membros do time"] },
      { title: "Priorização", description: "Priorize ações de melhoria com base em impacto esperado e viabilidade" },
      { title: "Documentação", description: "Documente resultados incluindo pontos discutidos e ações de melhoria", details: ["Inclua ponto de verificação nas Dailies ou próxima Retrospectiva", "Garanta que esforços de melhoria sejam contínuos"] },
      { title: "Feedback do Cliente", description: "Semelhante à Daily-C, obter feedback contínuo sobre mudanças implementadas", details: ["Pode ser feito através de revisões regulares ou durante reuniões de planejamento"] },
      { title: "Adaptações", description: "Se mudanças propostas impactarem cliente ou requisitos, devem ser validadas e aprovadas pelo cliente" }
    ],
    responsibilities: [
      { role: "GP", tasks: ["Atuar como facilitador garantindo discussão produtiva", "Garantir que todos tenham oportunidade de contribuir"] },
      { role: "Todos os membros", tasks: ["Participar ativamente", "Contribuir com observações honestas", "Comprometer-se com ações de melhoria"] }
    ],
    warnings: [
      "Criar ambiente seguro e sem julgamentos para discussão aberta",
      "Focar em PROCESSOS e MELHORIAS, não em culpar indivíduos",
      "Ações de melhoria devem ser ESPECÍFICAS e MENSURÁVEIS",
      "Acompanhar ações definidas na retrospectiva anterior"
    ],
    additionalInfo: "GP atua como facilitador da reunião, garantindo que a discussão seja produtiva e que todos os participantes tenham oportunidade de contribuir."
  }
];

export default function Ceremonies() {
  const [selectedCeremony, setSelectedCeremony] = useState<Ceremony>(ceremonies[0]);
  const [searchTerm, setSearchTerm] = useState("");
  const [, setLocation] = useLocation();

  const filteredCeremonies = ceremonies.filter(ceremony =>
    ceremony.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const Icon = selectedCeremony.icon;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-4 mb-6">
            <Button
              onClick={() => setLocation("/")}
              variant="outline"
              size="sm"
              className="gap-2"
            >
              <Home className="w-4 h-4" />
              Início
            </Button>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            📅 Cerimônias & Reuniões
          </h1>
          <p className="text-lg text-muted-foreground">
            Conheça todas as cerimônias do processo Maker Express com detalhamento completo
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-[320px_1fr] gap-8">
          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <div className="sticky top-4">
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  type="text"
                  placeholder="Buscar cerimônia..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>

              <div className="space-y-2">
                {filteredCeremonies.map((ceremony) => {
                  const CeremonyIcon = ceremony.icon;
                  return (
                    <motion.button
                      key={ceremony.id}
                      onClick={() => setSelectedCeremony(ceremony)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`w-full text-left p-4 rounded-xl transition-all ${
                        selectedCeremony.id === ceremony.id
                          ? "bg-primary text-primary-foreground shadow-lg"
                          : "bg-white hover:bg-accent border border-border"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <CeremonyIcon className="w-5 h-5 flex-shrink-0" />
                        <span className="font-semibold text-sm">{ceremony.title}</span>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCeremony.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              {/* Header */}
              <div className="p-8 rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 border-2 border-primary/20">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 rounded-full bg-primary/20">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <h2 className="text-3xl font-bold text-foreground">{selectedCeremony.title}</h2>
                </div>
                <p className="text-muted-foreground leading-relaxed">{selectedCeremony.description}</p>
              </div>

              {/* Info Cards */}
              <div className="grid md:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-white border border-border">
                  <Clock className="w-6 h-6 text-blue-600 mb-2" />
                  <h4 className="font-semibold text-sm text-foreground mb-1">Duração</h4>
                  <p className="text-xs text-muted-foreground">{selectedCeremony.duration}</p>
                </div>
                <div className="p-4 rounded-xl bg-white border border-border">
                  <Users className="w-6 h-6 text-green-600 mb-2" />
                  <h4 className="font-semibold text-sm text-foreground mb-1">Participantes</h4>
                  <p className="text-xs text-muted-foreground">{selectedCeremony.participants}</p>
                </div>
                <div className="p-4 rounded-xl bg-white border border-border">
                  <Target className="w-6 h-6 text-purple-600 mb-2" />
                  <h4 className="font-semibold text-sm text-foreground mb-1">Frequência</h4>
                  <p className="text-xs text-muted-foreground">{selectedCeremony.frequency}</p>
                </div>
              </div>

              {/* Objectives */}
              <div className="p-6 rounded-2xl bg-white border border-border">
                <h3 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                  <Target className="w-5 h-5 text-purple-600" />
                  Objetivos
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {selectedCeremony.objectives.map((obj, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-foreground text-sm mb-1">{obj.title}</h4>
                        <p className="text-xs text-muted-foreground">{obj.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Flow */}
              <div className="p-6 rounded-2xl bg-white border border-border">
                <h3 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                  <Layers className="w-5 h-5 text-blue-600" />
                  Fluxo da Cerimônia
                </h3>
                <div className="space-y-3">
                  {selectedCeremony.flow.map((step, idx) => (
                    <div key={idx} className="p-4 rounded-lg bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-blue-600">
                      <h4 className="font-bold text-blue-900 mb-1 text-sm">{step.title}</h4>
                      <p className="text-xs text-blue-800 mb-2">{step.description}</p>
                      {step.details && (
                        <ul className="text-xs text-blue-700 space-y-1 ml-4 mt-2">
                          {step.details.map((detail, didx) => (
                            <li key={didx}>• {detail}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Responsibilities */}
              {selectedCeremony.responsibilities && (
                <div className="p-6 rounded-2xl bg-white border border-border">
                  <h3 className="text-xl font-bold text-foreground mb-4">👥 Responsabilidades</h3>
                  <div className="space-y-3">
                    {selectedCeremony.responsibilities.map((resp, idx) => (
                      <div key={idx} className="p-4 rounded-lg bg-purple-50 border border-purple-200">
                        <h4 className="font-semibold text-purple-900 mb-2 text-sm">{resp.role}</h4>
                        <ul className="text-xs text-purple-800 space-y-1 ml-4">
                          {resp.tasks.map((task, tidx) => (
                            <li key={tidx}>• {task}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Warnings */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-amber-200">
                <h3 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-amber-600" />
                  Pontos de Atenção
                </h3>
                <ul className="space-y-2">
                  {selectedCeremony.warnings.map((warning, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="text-amber-600 font-bold flex-shrink-0">⚠️</span>
                      <span>{warning}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Additional Info */}
              {selectedCeremony.additionalInfo && (
                <div className="p-6 rounded-2xl bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200">
                  <h3 className="text-xl font-bold text-foreground mb-3 flex items-center gap-2">
                    <FileText className="w-5 h-5 text-green-600" />
                    Informações Adicionais
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{selectedCeremony.additionalInfo}</p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
