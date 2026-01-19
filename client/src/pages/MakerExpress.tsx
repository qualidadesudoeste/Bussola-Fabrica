import { SectionLayout } from "@/components/SectionLayout";
import { motion } from "framer-motion";
import { 
  FileText, 
  Users, 
  Calendar, 
  Code, 
  CheckCircle, 
  BarChart, 
  MessageSquare,
  Clock,
  Target,
  Lightbulb
} from "lucide-react";

export default function MakerExpress() {
  const etapas = [
    {
      numero: "0",
      titulo: "Pré-venda",
      subtitulo: "Identificação da demanda",
      icon: Lightbulb,
      descricao: "Análise de oportunidades de negócios e abertura de execução do projeto",
      topicos: [
        "Análise de Oportunidades de Negócios",
        "Seleção do Gerente de Projetos (GP) pela Diretoria",
        "Reunião preliminar com o cliente (prazo: 5 dias úteis)",
        "Elaboração da Análise de Oportunidade de Negócio (AON) em até 15 dias",
        "Validação pelo CTO da fábrica",
        "Envio de proposta comercial (prazo: 3 dias após aprovação do cliente)"
      ],
      prazo: "GP responde ao comercial em até 48 horas úteis"
    },
    {
      numero: "1",
      titulo: "Reunião de Abertura",
      subtitulo: "Apresentação da metodologia ao cliente",
      icon: Users,
      descricao: "Apresentação completa da metodologia Maker Express e alinhamento de expectativas",
      topicos: [
        "Apresentar metodologia Maker Express ao cliente (todo o time participará)",
        "Engajar clientes e garantir compromisso de disponibilidade",
        "Alinhamento sobre expectativas, ritmo e condução do projeto",
        "Estabelecer primeiras agendas",
        "Duração estimada: 1:30h",
        "Elaboração de Ata de Reunião (F-TECHPULSE-17 01) - preferencialmente gravada"
      ],
      prazo: "Prazo de 10 dias para alocar time técnico após abertura"
    },
    {
      numero: "2",
      titulo: "MAKER COMPASS",
      subtitulo: "Elaboração do documento central",
      icon: FileText,
      descricao: "Documento que contém o entendimento completo do projeto e guiará toda a execução",
      topicos: [
        "Elaborado pelo Analista de Requisitos designado pelo GP",
        "Contém 27 itens obrigatórios: Nome, Cliente, Destinatário, Tipo do Produto, Objetivo, Forma de Execução, Problemas atuais, Processos de Negócio, Macrofluxo, Funcionalidades, EAP, Dicionário EAP, Fronteira, Critérios de Sucesso, Requisitos Tecnológicos, Partes Interessadas, Integração, Volumetria, Matriz de Responsabilidade, Matriz de Comunicação, Estimativa, Cronograma, Premissas, Restrições, Riscos, Documentação de Suporte e Anexos",
        "Deve ser claro e completo para novos colaboradores",
        "Mantido atualizado durante todo o projeto",
        "Guia de toda a equipe durante a execução",
        "Recomendável uso de IA (chatgpt) para elaboração"
      ],
      prazo: "Apresentação ao cliente após elaboração"
    },
    {
      numero: "3",
      titulo: "Especificação de Requisitos",
      subtitulo: "Detalhamento da próxima Sprint",
      icon: FileText,
      descricao: "Baseado nos épicos do Maker Compass, requisitos são especificados para cada sprint",
      topicos: [
        "Reuniões regulares de refinamento com o cliente",
        "Detalhar macros requisitos e dividi-los em HUs (Histórias de Usuários)",
        "Participação de toda equipe técnica (Devs, Líder Técnico, Analista)",
        "Usar Maker Compass como referência permanente",
        "Evitar abordagens que fujam do escopo",
        "Software funcionando é mais importante que documentação abrangente",
        "Documentação básica: Maker Compass, HU documentada, Termo de aceite, Planilha FPA",
        "Registrar todas as anotações durante reunião",
        "Documentação enviada pelo cliente deve ser anexada ao Maker Compass"
      ],
      prazo: "Reuniões previamente agendadas com o cliente"
    },
    {
      numero: "3.1",
      titulo: "Histórias de Usuário",
      subtitulo: "Elaboração das HUs",
      icon: FileText,
      descricao: "Especificação deve ser elaborada preferencialmente em forma de História de Usuário",
      topicos: [
        "Utilizar template F-TECHPULSE XX - História de Usuário",
        "Protótipo criado preferencialmente no próprio Maker",
        "Regras de cada campo referenciadas nas HUs",
        "Padrão de nomenclatura: PROT - [NOME DA TELA] - [VERSÃO DO PROTÓTIPO]",
        "Não incluir aba 'estrutura e dados' do FRZ ao exportar",
        "Renomear tela seguindo padrão após importação",
        "Envio para aprovação do cliente após elaboração"
      ],
      prazo: "Documento aprovado anexado no repositório (drive) da fábrica"
    },
    {
      numero: "4",
      titulo: "Planejamento da Sprint",
      subtitulo: "Sprint Planning",
      icon: Calendar,
      descricao: "Garantir entendimento completo, refinar requisitos, distribuir tarefas e estimar tempo",
      topicos: [
        "Criar nova sprint no SIG ao iniciar planejamento",
        "Nomenclatura da Versão com 3 dígitos (ex.: 1.0.0)",
        "Código acompanhado de breve nome (ex.: AOP - 1.0.0)",
        "Versão corretiva: mudança do último dígito (Ex.: 1.0.1)",
        "Anexar Histórias de Usuários e documentos relevantes"
      ],
      prazo: "Duração padrão: 02 semanas (15 dias)"
    },
    {
      numero: "4.1",
      titulo: "Pré-planning",
      subtitulo: "Criação dos Cards no SIG",
      icon: FileText,
      descricao: "Transformar requisitos de negócio em tarefas técnicas da sprint via criação de Cards/tickets no SIG",
      topicos: [
        "Criação durante reunião entre todo time técnico (responsabilidade do Líder Técnico)",
        "Obedecer ao F-TECHPULSE-XX - PADRÃO DO CONTEÚDO DO CARD",
        "Card deve constar orientação sobre solução técnica",
        "Identificação: HU [+número sequencial] - resumo da História",
        "Sequência numérica única por projeto",
        "Cards criados seguindo sequência de HU do documento",
        "Todo card e HU obrigatoriamente associado a um Épico",
        "Épicos servem para acompanhar evolução e gerenciar roadmap",
        "Todas atividades (suporte, alteração, consulta) cadastradas no SIG via card",
        "Recomendável gravação da reunião"
      ],
      prazo: "Realizada na mesma reunião ou imediatamente após cadastro dos cards"
    },
    {
      numero: "4.2",
      titulo: "Sprint Planning",
      subtitulo: "Planning propriamente dita",
      icon: Calendar,
      descricao: "Distribuição das tarefas e dimensionamento do esforço técnico",
      topicos: [
        "Técnica do planning poker para definição de tempo",
        "Ferramenta online recomendada: https://planningpokeronline.com/new-game/",
        "Tempo estimado inclui desenvolvimento + tempo de teste + registros diários + informações no Maker + produção de artefatos + qualquer atividade relacionada",
        "Considerar complexidade, experiência e dependências de cada card",
        "Distribuição equivalente e proporcional considerando carga horária disponível",
        "Tempo total atribuído = equivalente ao total de horas disponíveis no período",
        "Considerar dependência existente entre os cards",
        "Fórmula da data final: (A) HH/dia disponível, (B) Total horas sprint, (C) Dias = (B)/(A), (D) Data Fim = Data Início + (C)",
        "Cálculo de horas diárias: 15min daily interna + 15min daily cliente + 2h Tech Pulse = aproximadamente 01h (uma hora) diária abatida",
        "Para sistemas em produção: reservar percentual para suporte/sustentação",
        "Cerimônia obrigatória registrada no SIG (participantes e período)"
      ],
      prazo: "Se cálculo > 15 dias: GP pode antecipar entrega, incluir mais escopo ou reduzir escopo"
    },
    {
      numero: "5",
      titulo: "Desenvolvimento da Sprint",
      subtitulo: "Execução das tarefas",
      icon: Code,
      descricao: "Desenvolvimento das funcionalidades planejadas com acompanhamento diário",
      topicos: [
        "Dar 'Play' ao iniciar atividade no SIG",
        "Dar 'Pause' ao interromper atividade",
        "Registrar percentual (%) de evolução e resumo das atividades ao interromper",
        "GP acompanha evolução do Board e toma providências imediatas",
        "Registrar impedimentos no campo próprio do SIG (card muda de cor)",
        "GP e/ou Líder Técnico: ação imediata para solucionar impedimento",
        "Registrar apontamentos na tarefa quando necessário",
        "Preencher campo solução ao finalizar desenvolvimento",
        "Mover card para 'review' (teste cruzado) após conclusão",
        "Testes com dados representativos da realidade do cliente",
        "Retornar para 'a fazer' se houver divergência com requisito",
        "Mover para 'teste' após validação do teste cruzado",
        "Líder Técnico libera sprint no SIG para equipe de qualidade",
        "Time online no discord, google meet ou outra ferramenta"
      ],
      prazo: "Contagem de pontos de função diariamente (META: 10 pontos/dia/Dev)"
    },
    {
      numero: "5.1",
      titulo: "Contagem de Pontos de Função",
      subtitulo: "Registro diário obrigatório",
      icon: BarChart,
      descricao: "Contagem diária realizada pelo Dev, revisada pelo analista de requisitos/CTO",
      topicos: [
        "Contagem realizada diariamente, sem exceção",
        "Tarefa incompleta: registrar trabalho parcial, contagem completa no dia seguinte",
        "GP garante execução por todos os membros do time",
        "Meta diária de produtividade apresentada mensalmente pela Diretoria",
        "META ATUAL: 10 pontos de função por dia por Dev",
        "Contagem revisada antes do envio ao Cliente",
        "Revisão pelo analista de requisitos ou profissional designado (excepcionalmente)",
        "CTO faz revisão e ateste final da contagem",
        "Time deve ter conhecimento em práticas de contagem (Manual IFPUG e SISP)",
        "Prazo de adaptação: até 30 dias a contar da divulgação do procedimento"
      ],
      prazo: "Disposição transitória: 30 dias para adaptação"
    },
    {
      numero: "6",
      titulo: "Reuniões DIÁRIAS com a EQUIPE",
      subtitulo: "Daily-E (Daily Scrum)",
      icon: MessageSquare,
      descricao: "Reunião diária de 15 minutos para alinhamento do time",
      topicos: [
        "Duração: 15 minutos",
        "Horário fixo conforme definido pela equipe (recomendado 08:30)",
        "Mesmo horário todos os dias para fortalecer cultura e garantir bloqueio de agenda",
        "Objetivo: disseminar conhecimento, identificar impedimentos, confirmar trabalho do dia",
        "Realização deve evitar outras interrupções do time ao longo do dia",
        "Board da sprint aberto e compartilhado",
        "Todos os membros do time participam",
        "GP atua como facilitador",
        "Podem participar stakeholders convidados (CTO, Diretor, técnico especializado)",
        "Preferencialmente via videoconferência, pode ocorrer presencial",
        "Responsabilidades do GP: garantir horário, manter foco, registrar impedimentos, feedbacks construtivos",
        "Responsabilidades da Equipe: compartilhar status, comunicar dificuldades, acompanhar pontos",
        "Fluxo: 1) Abertura, 2) Rodada de Atualizações (O que fiz ontem? O que vou fazer hoje? Tenho impedimento?), 3) Identificação de Impedimentos"
      ],
      prazo: "Diária, horário fixo, 15 minutos"
    },
    {
      numero: "6.1",
      titulo: "Reuniões DIÁRIAS com o CLIENTE",
      subtitulo: "Daily-C (Dailys)",
      icon: MessageSquare,
      descricao: "Reuniões diárias para validação dos itens desenvolvidos com o cliente",
      topicos: [
        "Validação dos itens desenvolvidos",
        "Feedback do cliente",
        "Ajustes necessários",
        "Participação de todos os atores responsáveis e envolvidos",
        "Garantir requisitos declarados de maneira correta e completa",
        "Evitar conflito entre necessidade de diferentes stakeholders",
        "Participação de apenas um representante do cliente pode comprometer o processo",
        "Em caso de indisponibilidade: GP comunica aos patrocinadores e Diretoria",
        "Comunicação por telefone com registro via email",
        "Diretoria da fábrica também deve ser comunicada",
        "Reuniões preferencialmente gravadas"
      ],
      prazo: "Diária, conforme disponibilidade do cliente"
    },
    {
      numero: "7",
      titulo: "Controle de Qualidade",
      subtitulo: "QA (produto e processo)",
      icon: CheckCircle,
      descricao: "Validação de funcionalidade, usabilidade e performance",
      topicos: [
        "QA valida funcionalidade, usabilidade e performance",
        "Testes de unidade (responsabilidade dos desenvolvedores)",
        "Testes de integração entre componentes",
        "Testes de sistema (ponta a ponta)",
        "Testes de aceitação do usuário (UAT - cliente valida)",
        "Processo de QA rigoroso para garantir altos padrões",
        "Registro e acompanhamento de defeitos encontrados"
      ],
      prazo: "Durante toda a sprint, antes da entrega"
    },
    {
      numero: "8",
      titulo: "Aceite da Sprint",
      subtitulo: "Sprint Review / Delivery",
      icon: CheckCircle,
      descricao: "Apresentação ao cliente/stakeholders das entregas finalizadas e aprovadas",
      topicos: [
        "Apresentação ao cliente/stakeholders",
        "Demonstração das funcionalidades desenvolvidas",
        "Coleta de feedback da revisão",
        "Aprovação formal das entregas",
        "Entregas finalizadas e aprovadas movem para 'Concluído'"
      ],
      prazo: "Ao final de cada sprint (a cada 15 dias)"
    },
    {
      numero: "9",
      titulo: "Avaliação de Satisfação",
      subtitulo: "Feedback do cliente",
      icon: Target,
      descricao: "Coleta de métricas de satisfação e ações de melhoria",
      topicos: [
        "Métricas de satisfação do cliente",
        "Coleta de feedback estruturado",
        "Identificação de pontos de melhoria",
        "Ações corretivas quando necessário"
      ],
      prazo: "Periodicamente durante o projeto"
    },
    {
      numero: "10",
      titulo: "Reunião de Retrospectiva",
      subtitulo: "Melhoria contínua",
      icon: Users,
      descricao: "Análise do que funcionou bem e o que pode melhorar para próxima sprint",
      topicos: [
        "O que funcionou bem na sprint",
        "O que pode melhorar",
        "Ações de melhoria para próxima sprint",
        "Registro de lições aprendidas",
        "Participação de todo o time",
        "Processo cíclico: sempre volta ao backlog"
      ],
      prazo: "Ao final de cada sprint, antes de iniciar nova sprint"
    }
  ];

  return (
    <SectionLayout title="⚡ Maker Express">
      <div className="mb-10">
        <p className="text-lg leading-relaxed mb-6 text-muted-foreground">
          O <strong>Maker Express</strong> é a metodologia própria da Fábrica de Software, baseada nos principais modelos de gestão ágil utilizados no mercado. O processo padroniza todas as etapas executadas pela Fábrica, incluindo pré-venda, análise e especificação das demandas, desenvolvimento, qualidade, entrega e gestão do andamento dos projetos.
        </p>

        <div className="p-6 rounded-2xl bg-gradient-to-br from-primary/10 via-primary/5 to-transparent border-2 border-primary/20 mb-8">
          <h3 className="text-xl font-bold text-foreground mb-3">🎯 Objetivo</h3>
          <p className="text-muted-foreground leading-relaxed">
            Padronizar os processos executados pela Fábrica de Software, incluindo todo o processo de pré-venda, análise e especificação das demandas, desenvolvimento, qualidade, entrega e gestão do andamento dos projetos.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-500/10 via-blue-500/5 to-transparent border-2 border-blue-500/20 mb-8">
          <h3 className="text-xl font-bold text-foreground mb-3">📋 Aplicação</h3>
          <p className="text-muted-foreground leading-relaxed">
            Aplica-se à Fábrica de Software, Comercial, Diretoria e à Qualidade.
          </p>
        </div>
      </div>

      <h3 className="text-2xl font-semibold text-foreground mt-12 mb-6">📊 Descrição das Etapas</h3>
      
      <div className="space-y-6">
        {etapas.map((etapa, index) => {
          const Icon = etapa.icon;
          return (
            <motion.div
              key={etapa.numero}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="border border-border rounded-2xl overflow-hidden bg-white hover:shadow-lg transition-all"
            >
              <div className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center text-white font-bold text-lg">
                    {etapa.numero}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <Icon className="w-6 h-6 text-primary" />
                      <h4 className="text-xl font-bold text-foreground">{etapa.titulo}</h4>
                    </div>
                    <p className="text-sm text-primary font-medium mb-3">{etapa.subtitulo}</p>
                    <p className="text-muted-foreground leading-relaxed mb-4">{etapa.descricao}</p>
                    
                    {etapa.prazo && (
                      <div className="flex items-center gap-2 mb-4 p-3 rounded-lg bg-amber-50 border border-amber-200">
                        <Clock className="w-4 h-4 text-amber-600 flex-shrink-0" />
                        <span className="text-sm text-amber-800 font-medium">{etapa.prazo}</span>
                      </div>
                    )}

                    <ul className="space-y-2">
                      {etapa.topicos.map((topico, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                          <span>{topico}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-12 p-8 rounded-2xl bg-gradient-to-br from-purple-500/10 via-purple-500/5 to-transparent border-2 border-purple-500/20">
        <h3 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-3">
          <BarChart className="w-7 h-7 text-purple-600" />
          Quadro Kanban – MAKER EXPRESS
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-purple-100">
                <th className="border border-purple-300 p-3 text-left font-semibold text-foreground">Backlog</th>
                <th className="border border-purple-300 p-3 text-left font-semibold text-foreground">Sprint Planning</th>
                <th className="border border-purple-300 p-3 text-left font-semibold text-foreground">Em Desenvolvimento</th>
                <th className="border border-purple-300 p-3 text-left font-semibold text-foreground">Em QA</th>
                <th className="border border-purple-300 p-3 text-left font-semibold text-foreground">Revisão</th>
                <th className="border border-purple-300 p-3 text-left font-semibold text-foreground">Concluído</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-border p-3 text-sm text-muted-foreground">Histórias priorizadas pelo PO</td>
                <td className="border border-border p-3 text-sm text-muted-foreground">Definição da Sprint (Squad + PO + SM)</td>
                <td className="border border-border p-3 text-sm text-muted-foreground">Devs atuam nas tarefas</td>
                <td className="border border-border p-3 text-sm text-muted-foreground">QA valida funcionalidade, usabilidade e performance</td>
                <td className="border border-border p-3 text-sm text-muted-foreground">Apresentação ao cliente/stakeholders</td>
                <td className="border border-border p-3 text-sm text-muted-foreground">Entregas finalizadas e aprovadas</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="mt-4 p-4 bg-purple-50 rounded-lg border border-purple-200">
          <p className="text-sm text-purple-900">
            <strong>🔄 Observação:</strong> <strong>Daily-E</strong> acontece durante "Em Desenvolvimento". <strong>Daily-C</strong> acontece paralelamente, trazendo visibilidade à comissão.
          </p>
        </div>
      </div>

      <div className="mt-8 text-center">
        <img 
          src="/fluxograma.png" 
          alt="Fluxograma do Processo Maker Express" 
          className="mx-auto rounded-2xl shadow-lg border-2 border-border max-w-full h-auto"
        />
        <p className="text-sm text-muted-foreground mt-4">
          📍 <strong>Explicação rápida do fluxograma:</strong> O processo é <strong>cíclico</strong> → sempre volta ao backlog. <strong>Daily-E</strong> garante acompanhamento interno do squad. <strong>Daily-C</strong> dá visibilidade à comissão, sem travar o fluxo de desenvolvimento.
        </p>
      </div>
    </SectionLayout>
  );
}
