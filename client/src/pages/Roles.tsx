import { SectionLayout } from "@/components/SectionLayout";
import { motion } from "framer-motion";
import { Users, Shield, Code, FileText, TestTube, BarChart3, Briefcase } from "lucide-react";

export default function Roles() {
  const roles = [
    {
      title: "Diretoria",
      icon: Shield,
      color: "from-purple-500 to-purple-600",
      responsibilities: [
        "Autorizar a realização de reunião preliminar com o cliente",
        "Acompanhar indicadores da Fábrica",
        "Definir diretrizes estratégicas da Fábrica de Software",
        "Aprovar mudanças de escopo e alinhamentos estratégicos",
        "Validar alocações de recursos críticos e priorizações de projetos"
      ]
    },
    {
      title: "CTO (Chief Technology Officer)",
      icon: Code,
      color: "from-blue-500 to-blue-600",
      responsibilities: [
        "Definir padrões técnicos e boas práticas da Fábrica",
        "Aprovar decisões técnicas críticas dos projetos",
        "Gerenciar tecnologias e arquiteturas adotadas pela empresa",
        "Apoiar os times na resolução de desafios técnicos",
        "Aprovação final da contagem de pontos de função"
      ]
    },
    {
      title: "Gerente de Projetos (GP)",
      icon: Briefcase,
      color: "from-green-500 to-green-600",
      responsibilities: [
        "Garantir a execução adequada dos projetos e alinhamento com os stakeholders",
        "Acompanhar cronogramas, desenvolvimento das sprints, entregas e impedimentos dos times",
        "Manter comunicação ativa com a Diretoria e CTO",
        "Supervisionar a elaboração de atas de reuniões e demais documentações",
        "Validar a priorização e divisão das sprints",
        "Assegurar que o Maker Compass esteja atualizado e validado",
        "Definir a equipe alocada junto à Diretoria e CTO",
        "Gerenciar riscos e mudanças no escopo do projeto",
        "Facilitar Daily-E e garantir realização das cerimônias",
        "Enviar Status Report semanal (F-TECHPULSE-XX) para clientes, Diretoria e CTO"
      ]
    },
    {
      title: "Líder Técnico (LT)",
      icon: Code,
      color: "from-orange-500 to-orange-600",
      responsibilities: [
        "Participar do levantamento de requisitos",
        "Participar e liderar todas as Dailys",
        "Garantir a implementação de boas práticas no desenvolvimento",
        "Orientar e apoiar desenvolvedores na execução das atividades",
        "Revisar código e validar soluções técnicas",
        "Disponibilizar versão liberada no ambiente de homologação do cliente",
        "Conduzir pré-planning (criação dos cards no SIG)",
        "Liberar sprint para equipe de qualidade após desenvolvimento"
      ]
    },
    {
      title: "Analista de Requisitos",
      icon: FileText,
      color: "from-cyan-500 to-cyan-600",
      responsibilities: [
        "Elaborar o Maker Compass",
        "Registrar em Ata e gravar reuniões de levantamento de requisitos",
        "Revisar a contagem de Pontos de Função e registrar no SIG",
        "Participar do levantamento de requisitos detalhados (histórias de usuários)",
        "Garantir que os requisitos estão bem documentados e alinhados com as necessidades do cliente",
        "Cumprir os processos e procedimentos relacionados ao seu trabalho"
      ]
    },
    {
      title: "Desenvolvedor (Dev)",
      icon: Code,
      color: "from-indigo-500 to-indigo-600",
      responsibilities: [
        "Participar do levantamento de requisitos",
        "Participar de todas as dailys",
        "Desenvolver os cards / tickets atribuídos dentro do prazo estipulado",
        "Incluir informações necessárias no Maker para a produção dos artefatos (dicas de campos, campo ajuda dos formulários e telas, ícones)",
        "Executar testes cruzados nos casos designados",
        "Devolver Card ao desenvolvedor responsável, caso identifique falha no teste cruzado",
        "Garantir a conformidade dos fluxos e formulários com os padrões da empresa",
        "Realizar diariamente a contagem dos pontos de função dos itens executados por ele no dia",
        "Dar 'Play' ao iniciar atividade e 'Pause' ao interromper no SIG",
        "Registrar percentual de evolução e resumo ao interromper atividade",
        "Preencher campo solução ao finalizar desenvolvimento",
        "Mover cards entre colunas conforme progresso (review, teste)"
      ]
    },
    {
      title: "Analista de Qualidade (QA)",
      icon: TestTube,
      color: "from-pink-500 to-pink-600",
      responsibilities: [
        "Realizar validação de toda a sprint liberada para testes",
        "Identificar e reportar detalhadamente e com evidências falhas encontradas nos testes",
        "Testar funcionalidade completa antes de devolver para correção",
        "Verificar aderência do sistema às especificações documentadas",
        "Realizar auditoria de processos nos projetos",
        "Utilizar dados representativos da realidade do cliente nos testes",
        "Proibido uso de nomes, expressões ou conteúdo ofensivo, impróprio ou inapropriado",
        "Registrar erros em cards do tipo 'corretivo' com descrição clara",
        "Gravar vídeos com áudio para facilitar entendimento dos problemas",
        "Autonomia para aprovar e autorizar que a entrega seja realizada para o cliente",
        "Realizar testes em até 02 dias úteis",
        "Aplicar pesquisa de satisfação com o cliente após entregas"
      ]
    },
    {
      title: "Analista de Processos",
      icon: BarChart3,
      color: "from-amber-500 to-amber-600",
      responsibilities: [
        "Cadastrar contratos no SIG para viabilizar gestão do saldo disponível, data de vigência e aditivos",
        "Garantir que a documentação da entrega, exigidos no contrato e aditivos estejam anexadas corretamente no SIG e enviados ao cliente para faturamento",
        "Encaminhar documentação aprovada pelo cliente ao setor financeiro para emissão de nota fiscal",
        "Manter atualizada planilha de entregas",
        "Controlar saldo dos contratos e avisar antecipadamente eventual dificuldade ou falta de saldo",
        "Gerenciar contratos de mão-de-obra terceirizada / PJ"
      ]
    }
  ];

  return (
    <SectionLayout title="👥 Papéis & Responsabilidades">
      <p className="text-lg leading-relaxed mb-8 text-muted-foreground">
        A estrutura padrão do time do projeto (<strong>squad</strong>) deve ser composta por <strong>Gerente de Projetos</strong>, <strong>Líder técnico</strong>, <strong>Desenvolvedor(es)</strong>, <strong>Analista de Requisitos</strong> e, de forma não exclusiva, <strong>Analista de qualidade</strong>. Conheça as principais responsabilidades de cada papel na Fábrica de Software:
      </p>

      <div className="grid gap-6">
        {roles.map((role, index) => {
          const Icon = role.icon;
          return (
            <motion.div
              key={role.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="border border-border rounded-2xl overflow-hidden bg-white hover:shadow-lg transition-all"
            >
              <div className={`p-6 bg-gradient-to-r ${role.color} text-white`}>
                <div className="flex items-center gap-3">
                  <Icon className="w-8 h-8" />
                  <h3 className="text-2xl font-bold">{role.title}</h3>
                </div>
              </div>
              <div className="p-6">
                <ul className="space-y-3">
                  {role.responsibilities.map((resp, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center mt-0.5">
                        <div className="w-2 h-2 rounded-full bg-primary"></div>
                      </div>
                      <span className="text-muted-foreground leading-relaxed">{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-12 p-6 rounded-2xl bg-gradient-to-br from-blue-50 to-purple-50 border-2 border-blue-200">
        <h3 className="text-xl font-bold text-foreground mb-4">📋 Estrutura do Squad</h3>
        <p className="text-muted-foreground leading-relaxed mb-4">
          A estrutura padrão do time do projeto (squad) é composta pelos seguintes papéis principais:
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 bg-white rounded-lg border border-blue-200">
            <h4 className="font-semibold text-foreground mb-2">Papéis Obrigatórios</h4>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li>• Gerente de Projetos (GP)</li>
              <li>• Líder Técnico (LT)</li>
              <li>• Desenvolvedor(es) (Dev)</li>
              <li>• Analista de Requisitos</li>
            </ul>
          </div>
          <div className="p-4 bg-white rounded-lg border border-purple-200">
            <h4 className="font-semibold text-foreground mb-2">Papéis de Suporte</h4>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li>• Analista de Qualidade (não exclusivo)</li>
              <li>• Analista de Processos</li>
              <li>• CTO (apoio técnico)</li>
              <li>• Diretoria (decisões estratégicas)</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-8 p-6 rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-amber-200">
        <h3 className="text-xl font-bold text-foreground mb-4">⚠️ Observações Importantes</h3>
        <ul className="space-y-3 text-muted-foreground">
          <li className="flex items-start gap-2">
            <span className="text-amber-600 font-bold flex-shrink-0">•</span>
            <span>A alocação, exclusão ou transferência de qualquer colaborador a um projeto deve ser previamente alinhada com CTO e Diretoria.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-600 font-bold flex-shrink-0">•</span>
            <span>Sempre que um colaborador já estiver alocado em um projeto e houver necessidade de realocação ou apoio a outro projeto de Gerente diferente, ainda que a alocação seja parcial e curta, deve haver alinhamento prévio com o GP atual.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-600 font-bold flex-shrink-0">•</span>
            <span>Todos os times da fábrica, independente da função exercida no squad, devem permanecer conectados na ferramenta de reunião online disponibilizada pela empresa (ex.: Discord) durante todo o horário de expediente.</span>
          </li>
        </ul>
      </div>
    </SectionLayout>
  );
}
