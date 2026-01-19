import ManualLayout from "@/components/ManualLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  CheckCircle2,
  FileText,
  Bot,
  Upload,
  Settings,
  FolderTree,
  Tag,
  Calendar,
  ClipboardList,
  Lightbulb,
  Paperclip,
  Workflow,
  Info,
  Download,
  FileCode,
  Image as ImageIcon,
} from "lucide-react";
import { motion } from "framer-motion";

export default function ManualQualidade() {
  return (
    <ManualLayout>
      <div className="space-y-16">
        {/* Início */}
        <motion.section 
          id="inicio" 
          className="scroll-mt-20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="space-y-8">
            <div className="text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", duration: 0.6 }}
                className="inline-block mb-6"
              >
                <div className="p-6 rounded-3xl bg-gradient-to-br from-primary/20 to-purple-500/20 border-2 border-primary/30">
                  <FileText className="w-16 h-16 text-primary" />
                </div>
              </motion.div>
              <h1 className="text-5xl font-bold text-foreground mb-4">
                Manual para Criação de Cards
              </h1>
              <p className="text-xl text-muted-foreground">
                Sistema Integrado Gerencial
              </p>
            </div>

            <Card className="border-2 border-primary/30 bg-gradient-to-br from-primary/5 to-transparent">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-2xl">
                  <FileText className="h-7 w-7 text-primary" />
                  Histórico de Revisão
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { version: "v4", date: "21/11/2025", description: "Atualização do documento" },
                    { version: "v3", date: "24/08/2025", description: "Ajustes no template" },
                    { version: "v2", date: "23/05/2025", description: "Ajustes no template" },
                    { version: "v1", date: "Data inicial", description: "Criação do documento" },
                  ].map((item, index) => (
                    <motion.div
                      key={item.version}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start gap-4 pb-4 border-b border-border last:border-0"
                    >
                      <Badge variant="outline" className="text-sm px-3 py-1">
                        {item.version}
                      </Badge>
                      <div className="flex-1">
                        <p className="font-semibold text-foreground">{item.date}</p>
                        <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </motion.section>

        {/* Boas Práticas */}
        <motion.section 
          id="boas-praticas" 
          className="scroll-mt-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="space-y-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 rounded-2xl bg-primary/10">
                <CheckCircle2 className="h-10 w-10 text-primary" />
              </div>
              <h2 className="text-4xl font-bold text-foreground">Boas Práticas</h2>
            </div>

            <Alert className="border-2 border-primary/40 bg-gradient-to-r from-primary/10 to-transparent">
              <Info className="h-5 w-5 text-primary" />
              <AlertDescription className="text-base text-foreground leading-relaxed">
                A equipe de qualidade pode registrar cards de sugestão com base nas análises realizadas durante os testes, desde que sejam previamente alinhadas com o analista de requisitos do sistema.
              </AlertDescription>
            </Alert>

            <div className="prose prose-lg max-w-none text-muted-foreground leading-relaxed space-y-6">
              <p>
                A equipe de qualidade pode registrar cards de sugestão com base nas análises realizadas durante os testes, desde que sejam previamente alinhadas com o analista de requisitos do sistema. Sugestões de usabilidade podem ser criadas diretamente pela equipe de QA. Se consideradas relevantes, mas não essenciais para a sprint atual, essas sugestões poderão ser movidas para o backlog pelo analista de requisitos ou pelo líder técnico, desde que haja alinhamento com o gerente do projeto.
              </p>
              <p>
                Para garantir que os erros sejam bem documentados e compreendidos pela equipe de desenvolvimento, é essencial seguir um padrão claro na descrição dos defeitos.
              </p>
              <p>
                A equipe de QA deve garantir que toda a funcionalidade seja testada antes de devolver um card para a equipe de desenvolvimento. Caso um erro seja identificado durante os testes, mas não impeça a continuidade do fluxo principal, os testes devem prosseguir até a validação de todos os cenários. Isso evita devoluções prematuras, reduzindo ciclos desnecessários de retrabalho e aumentando a eficiência do processo.
              </p>
              <p>
                Além disso, é responsabilidade da equipe de qualidade executar testes de desempenho para identificar gargalos e falhas de performance no sistema. Antes de classificar qualquer problema como defeito crítico, é fundamental verificar se o comportamento está relacionado ao ambiente de testes ou à funcionalidade em si. Essa análise evita a criação de incidentes desnecessários e garante que os esforços estejam focados em ajustes realmente relevantes.
              </p>
              <p>
                Por fim, para otimizar o fluxo de trabalho e evitar falhas de comunicação entre as equipes, é fundamental manter uma interação eficiente entre QA e desenvolvimento.
              </p>
            </div>
          </div>
        </motion.section>

        {/* Criação Automatizada via Chatbot */}
        <motion.section 
          id="criacao-chatbot" 
          className="scroll-mt-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="space-y-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 rounded-2xl bg-primary/10">
                <Bot className="h-10 w-10 text-primary" />
              </div>
              <h2 className="text-4xl font-bold text-foreground">
                Criação Automatizada de Cards via Chatbot
              </h2>
            </div>

            <Alert className="border-2 border-primary/40 bg-gradient-to-r from-primary/10 to-transparent">
              <Info className="h-5 w-5 text-primary" />
              <AlertDescription className="text-base text-foreground leading-relaxed">
                A fábrica conta com chatbots especializados que automatizam a criação de cards técnicos. Basta anexar a História de Usuário (HU) em PDF e o sistema gera os cards completos em HTML, prontos para serem inseridos no SIG.
              </AlertDescription>
            </Alert>

            {/* Passo 1 */}
            <Card id="passo-1" className="scroll-mt-20 border-2 hover:border-primary/50 transition-all">
              <CardHeader className="bg-gradient-to-r from-primary/10 to-transparent">
                <CardTitle className="flex items-center gap-3 text-xl">
                  <span className="flex items-center justify-center w-10 h-10 rounded-full bg-primary text-primary-foreground text-lg font-bold shadow-lg">
                    1
                  </span>
                  Acessar o Chatbot Apropriado
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6 space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  Localize o chatbot desejado na lista de GPTs disponíveis.
                </p>
                <div className="rounded-xl overflow-hidden border-2 border-border shadow-lg">
                  <img 
                    src="/page_4.png" 
                    alt="Passo 1 - Acessar Chatbot" 
                    className="w-full h-auto"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Passo 2 */}
            <Card id="passo-2" className="scroll-mt-20 border-2 hover:border-primary/50 transition-all">
              <CardHeader className="bg-gradient-to-r from-primary/10 to-transparent">
                <CardTitle className="flex items-center gap-3 text-xl">
                  <span className="flex items-center justify-center w-10 h-10 rounded-full bg-primary text-primary-foreground text-lg font-bold shadow-lg">
                    2
                  </span>
                  Anexar a História de Usuário/Requisito Funcional
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6 space-y-4">
                <div className="flex items-start gap-4 p-4 rounded-lg bg-accent/50">
                  <Upload className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                  <div className="flex-1">
                    <p className="text-foreground leading-relaxed mb-2">
                      Clique no ícone de anexo ou arraste o arquivo PDF da HU/RF.
                    </p>
                    <p className="text-sm text-muted-foreground">
                      <strong className="text-foreground">Importante:</strong> Certifique-se de que o arquivo está no formato PDF.
                    </p>
                  </div>
                </div>
                <div className="rounded-xl overflow-hidden border-2 border-border shadow-lg">
                  <img 
                    src="/page_4.png" 
                    alt="Passo 2 - Anexar HU/RF" 
                    className="w-full h-auto"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Passo 3 */}
            <Card id="passo-3" className="scroll-mt-20 border-2 hover:border-primary/50 transition-all">
              <CardHeader className="bg-gradient-to-r from-primary/10 to-transparent">
                <CardTitle className="flex items-center gap-3 text-xl">
                  <span className="flex items-center justify-center w-10 h-10 rounded-full bg-primary text-primary-foreground text-lg font-bold shadow-lg">
                    3
                  </span>
                  Selecionar o Tipo de Card
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6 space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="p-6 border-2 border-border rounded-xl bg-gradient-to-br from-blue-50 to-transparent hover:border-primary/50 transition-all">
                    <h4 className="font-bold text-lg mb-3 text-foreground flex items-center gap-2">
                      <FileCode className="w-5 h-5 text-primary" />
                      TASK
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Quebrar a HU/RF em tarefas técnicas detalhadas. O chatbot gera cards seguindo os manuais de boas práticas Maker e Qualidade e limite de 420 minutos por atividade.
                    </p>
                  </div>
                  <div className="p-6 border-2 border-border rounded-xl bg-gradient-to-br from-red-50 to-transparent hover:border-primary/50 transition-all">
                    <h4 className="font-bold text-lg mb-3 text-foreground flex items-center gap-2">
                      <AlertDescription className="w-5 h-5 text-red-600" />
                      BUG
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Criar cards de correção. O chatbot solicitará os detalhes do bug.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Passo 4 */}
            <Card id="passo-4" className="scroll-mt-20 border-2 hover:border-primary/50 transition-all">
              <CardHeader className="bg-gradient-to-r from-primary/10 to-transparent">
                <CardTitle className="flex items-center gap-3 text-xl">
                  <span className="flex items-center justify-center w-10 h-10 rounded-full bg-primary text-primary-foreground text-lg font-bold shadow-lg">
                    4
                  </span>
                  Aguarde o Processamento
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6 space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  O sistema exibirá "Analisando..." enquanto processa a HU/RF. O chatbot irá gerar o HTML completo do(s) card(s).
                </p>
                <div className="rounded-xl overflow-hidden border-2 border-border shadow-lg">
                  <img 
                    src="/page_5.png" 
                    alt="Passo 4 - Processamento" 
                    className="w-full h-auto"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Passo 5 */}
            <Card id="passo-5" className="scroll-mt-20 border-2 hover:border-primary/50 transition-all">
              <CardHeader className="bg-gradient-to-r from-primary/10 to-transparent">
                <CardTitle className="flex items-center gap-3 text-xl">
                  <span className="flex items-center justify-center w-10 h-10 rounded-full bg-primary text-primary-foreground text-lg font-bold shadow-lg">
                    5
                  </span>
                  Copie o HTML Gerado
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6 space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  Clique no botão "Copiar código" no canto superior direito do bloco de código, todo o HTML será copiado para sua área de transferência.
                </p>
                <div className="rounded-xl overflow-hidden border-2 border-border shadow-lg">
                  <img 
                    src="/page_5.png" 
                    alt="Passo 5 - Copiar HTML" 
                    className="w-full h-auto"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Passo 6 */}
            <Card id="passo-6" className="scroll-mt-20 border-2 hover:border-primary/50 transition-all">
              <CardHeader className="bg-gradient-to-r from-primary/10 to-transparent">
                <CardTitle className="flex items-center gap-3 text-xl">
                  <span className="flex items-center justify-center w-10 h-10 rounded-full bg-primary text-primary-foreground text-lg font-bold shadow-lg">
                    6
                  </span>
                  Cole no SIG
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6 space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  Acesse o Sistema Integrado Gerencial (SIG), navegue até a área de criação de cards, cole o HTML copiado no campo apropriado. O sistema irá renderizar automaticamente o card formatado.
                </p>
                <div className="rounded-xl overflow-hidden border-2 border-border shadow-lg">
                  <img 
                    src="/page_6.png" 
                    alt="Passo 6 - Colar no SIG" 
                    className="w-full h-auto"
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </motion.section>

        {/* Campos de Identificação */}
        <motion.section 
          id="campos-identificacao" 
          className="scroll-mt-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="space-y-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 rounded-2xl bg-primary/10">
                <FolderTree className="h-10 w-10 text-primary" />
              </div>
              <h2 className="text-4xl font-bold text-foreground">Campos de Identificação</h2>
            </div>

            <div className="grid gap-4">
              {[
                { label: "Cód.", description: "preenchido automaticamente pelo sistema." },
                { label: "Versão", description: "selecione a versão em que o card será tratado." },
                { label: "Nº RF", description: "deve ser preenchido com a numeração da história de usuário (HUXX)." },
                { label: "Ordem", description: "preenchido automaticamente." },
                { label: "RF Dependente", description: "caso o card dependa de outro já criado, indicar aqui o número correspondente." },
              ].map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-4 p-5 border-2 border-border rounded-xl bg-gradient-to-r from-accent/30 to-transparent hover:border-primary/50 transition-all"
                >
                  <Badge variant="outline" className="text-base px-4 py-2 font-semibold">
                    {item.label}
                  </Badge>
                  <p className="text-muted-foreground leading-relaxed flex-1">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Projeto e Status */}
        <motion.section 
          id="projeto-status" 
          className="scroll-mt-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="space-y-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 rounded-2xl bg-primary/10">
                <Settings className="h-10 w-10 text-primary" />
              </div>
              <h2 className="text-4xl font-bold text-foreground">Projeto e Status</h2>
            </div>

            <div className="grid gap-4">
              <Card className="border-2 hover:border-primary/50 transition-all">
                <CardHeader className="bg-gradient-to-r from-primary/10 to-transparent">
                  <CardTitle>Projeto</CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <p className="text-muted-foreground leading-relaxed">
                    Selecionar o projeto correto (exemplo: <span className="font-mono text-foreground">SMED-MGCE</span>).
                  </p>
                </CardContent>
              </Card>

              <Card className="border-2 hover:border-primary/50 transition-all">
                <CardHeader className="bg-gradient-to-r from-primary/10 to-transparent">
                  <CardTitle>Status</CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <p className="text-muted-foreground leading-relaxed">
                    Indica a situação do card (<span className="italic">A Fazer, Em Andamento, Concluído</span> etc.).
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </motion.section>

        {/* Classificação */}
        <motion.section 
          id="classificacao" 
          className="scroll-mt-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="space-y-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 rounded-2xl bg-primary/10">
                <Tag className="h-10 w-10 text-primary" />
              </div>
              <h2 className="text-4xl font-bold text-foreground">Classificação</h2>
            </div>

            <div className="space-y-4">
              <Card className="border-2 hover:border-primary/50 transition-all">
                <CardHeader className="bg-gradient-to-r from-primary/10 to-transparent">
                  <CardTitle>Categoria</CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="grid gap-3">
                    <div className="flex items-start gap-3 p-4 rounded-lg bg-blue-50 border-2 border-blue-200">
                      <Badge className="bg-blue-600">Melhoria</Badge>
                      <p className="text-sm text-muted-foreground">para criação ou alteração de funcionalidades.</p>
                    </div>
                    <div className="flex items-start gap-3 p-4 rounded-lg bg-red-50 border-2 border-red-200">
                      <Badge className="bg-red-600">Corretiva</Badge>
                      <p className="text-sm text-muted-foreground">para erros identificados em testes ou produção.</p>
                    </div>
                    <div className="flex items-start gap-3 p-4 rounded-lg bg-green-50 border-2 border-green-200">
                      <Badge className="bg-green-600">Outras atividades</Badge>
                      <p className="text-sm text-muted-foreground">sugestões, ajustes técnicos ou usabilidade.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="grid gap-4 md:grid-cols-2">
                <Card className="border-2 hover:border-primary/50 transition-all">
                  <CardHeader className="bg-gradient-to-r from-primary/10 to-transparent">
                    <CardTitle className="text-lg">Origem da Corretiva</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <p className="text-muted-foreground">
                      Indicar se foi identificado pela <span className="font-semibold text-foreground">Equipe de Teste</span> ou <span className="font-semibold text-foreground">Cliente</span>.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-2 hover:border-primary/50 transition-all">
                  <CardHeader className="bg-gradient-to-r from-primary/10 to-transparent">
                    <CardTitle className="text-lg">RF Origem da Corretiva</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <p className="text-muted-foreground">
                      Vincular ao card original em que o erro foi identificado.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-2 hover:border-primary/50 transition-all md:col-span-2">
                  <CardHeader className="bg-gradient-to-r from-primary/10 to-transparent">
                    <CardTitle className="text-lg">Complexidade</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <p className="text-muted-foreground">
                      Selecionar nível estimado: <span className="font-semibold text-foreground">baixa, média, alta</span>.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Planejamento */}
        <motion.section 
          id="planejamento" 
          className="scroll-mt-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="space-y-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 rounded-2xl bg-primary/10">
                <Calendar className="h-10 w-10 text-primary" />
              </div>
              <h2 className="text-4xl font-bold text-foreground">Planejamento</h2>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {[
                { label: "Início Previsto", description: "informar a data planejada para início." },
                { label: "Data Conclusão", description: "estimativa ou data de término." },
                { label: "T. Previsto (min)", description: "se não for responsável técnico, preencher 0." },
                { label: "T. Total (min)", description: "preenchido automaticamente pelo sistema." },
                { label: "% Feito", description: "atualizado durante a execução." },
                { label: "Épico", description: "selecionar o épico correspondente, se aplicável." },
                { label: "Story Point", description: "preencher com pontos de história definidos no planejamento." },
              ].map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="border-2 hover:border-primary/50 transition-all h-full">
                    <CardHeader className="bg-gradient-to-r from-primary/10 to-transparent">
                      <CardTitle className="text-lg">{item.label}</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-6">
                      <p className="text-muted-foreground">{item.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Atividades do Requisito */}
        <motion.section 
          id="atividades" 
          className="scroll-mt-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="space-y-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 rounded-2xl bg-primary/10">
                <ClipboardList className="h-10 w-10 text-primary" />
              </div>
              <h2 className="text-4xl font-bold text-foreground">Atividades do Requisito</h2>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <Card className="border-2 hover:border-primary/50 transition-all">
                <CardHeader className="bg-gradient-to-r from-primary/10 to-transparent">
                  <CardTitle className="text-lg">Atividade do Requisito</CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <p className="text-muted-foreground">Selecionar o tipo de atividade.</p>
                </CardContent>
              </Card>

              <Card className="border-2 hover:border-primary/50 transition-all">
                <CardHeader className="bg-gradient-to-r from-primary/10 to-transparent">
                  <CardTitle className="text-lg">PF Estimado</CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <p className="text-muted-foreground">Inserir o valor estimado de Pontos de Função, se aplicável.</p>
                </CardContent>
              </Card>

              <Card className="border-2 hover:border-primary/50 transition-all">
                <CardHeader className="bg-gradient-to-r from-primary/10 to-transparent">
                  <CardTitle className="text-lg">Responsável do Requisito</CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <p className="text-muted-foreground">Selecionar o colaborador responsável.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </motion.section>

        {/* Solução Dada */}
        <motion.section 
          id="solucao" 
          className="scroll-mt-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="space-y-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 rounded-2xl bg-primary/10">
                <Lightbulb className="h-10 w-10 text-primary" />
              </div>
              <h2 className="text-4xl font-bold text-foreground">Solução Dada</h2>
            </div>

            <Card className="border-2 border-primary/30">
              <CardHeader className="bg-gradient-to-r from-primary/10 to-transparent">
                <CardTitle>Descrição da Solução</CardTitle>
              </CardHeader>
              <CardContent className="pt-6 space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  Campo destinado à equipe de desenvolvimento para registrar a solução implementada.
                </p>
                <Alert className="border-2 border-primary/40">
                  <Info className="h-5 w-5 text-primary" />
                  <AlertDescription>
                    <strong className="text-foreground">Exemplo:</strong> <span className="italic">Ajustado evento onclick do botão "Salvar" para disparar validação e gravação em banco.</span>
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>
          </div>
        </motion.section>

        {/* Anexos do Card */}
        <motion.section 
          id="anexos" 
          className="scroll-mt-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="space-y-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 rounded-2xl bg-primary/10">
                <Paperclip className="h-10 w-10 text-primary" />
              </div>
              <h2 className="text-4xl font-bold text-foreground">Anexos do Card</h2>
            </div>

            <Alert className="border-2 border-primary/40 bg-gradient-to-r from-primary/10 to-transparent">
              <Info className="h-5 w-5 text-primary" />
              <AlertDescription className="text-base text-foreground">
                Para garantir clareza e rastreabilidade, sempre incluir anexos.
              </AlertDescription>
            </Alert>

            <div className="space-y-4">
              <Card className="border-2 hover:border-primary/50 transition-all">
                <CardHeader className="bg-gradient-to-r from-primary/10 to-transparent">
                  <CardTitle className="flex items-center gap-3">
                    <ImageIcon className="h-6 w-6 text-primary" />
                    Prints de Tela
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6 space-y-4">
                  <div className="flex items-start gap-3 p-4 rounded-lg bg-yellow-50 border-2 border-yellow-200">
                    <Badge className="bg-yellow-600 text-xs">Importante</Badge>
                    <p className="text-sm text-muted-foreground">
                      Captura de tela completa, com <span className="font-semibold text-foreground">data/hora e link visível</span>.
                    </p>
                  </div>
                  <p className="text-muted-foreground">
                    Utilizar ferramentas como <a href="https://picpick.app" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-semibold">PicPick</a>, <a href="https://lightshot.en.softonic.com/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-semibold">Lightshot</a>, <span className="font-semibold text-foreground">Ferramenta de Captura Windows</span>.
                  </p>
                  <div className="flex items-start gap-3 p-4 rounded-lg bg-accent">
                    <FileText className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                    <p className="text-sm text-muted-foreground">
                      Nomear arquivos como: <code className="px-2 py-1 rounded bg-background font-mono text-xs">print_[nome_tela]_[erro]</code>
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 hover:border-primary/50 transition-all">
                <CardHeader className="bg-gradient-to-r from-primary/10 to-transparent">
                  <CardTitle className="flex items-center gap-3">
                    <Download className="h-6 w-6 text-primary" />
                    Vídeos curtos (até 2min)
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6 space-y-4">
                  <p className="text-muted-foreground">
                    Mostrar o erro acontecendo, com narração ou legenda.
                  </p>
                  <p className="text-muted-foreground">
                    Utilizar ferramentas como <a href="https://obsproject.com/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-semibold">oCam</a> ou <a href="https://picpick.app" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-semibold">PicPick</a>.
                  </p>
                  <div className="flex items-start gap-3 p-4 rounded-lg bg-accent">
                    <FileText className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                    <p className="text-sm text-muted-foreground">
                      Nomear arquivos como: <code className="px-2 py-1 rounded bg-background font-mono text-xs">video_[nome_tela]_[erro]</code>
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 hover:border-primary/50 transition-all">
                <CardHeader className="bg-gradient-to-r from-primary/10 to-transparent">
                  <CardTitle className="flex items-center gap-3">
                    <FileText className="h-6 w-6 text-primary" />
                    Regras da HU
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6 space-y-4">
                  <p className="text-muted-foreground">
                    Inserir trecho da História de Usuário afetada.
                  </p>
                  <div className="flex items-start gap-3 p-4 rounded-lg bg-accent">
                    <FileText className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                    <p className="text-sm text-muted-foreground">
                      Nomear arquivos como: <code className="px-2 py-1 rounded bg-background font-mono text-xs text-red-600">HUXX_regra_negocio</code>
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </motion.section>

        {/* Fluxograma */}
        <motion.section 
          id="fluxograma" 
          className="scroll-mt-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="space-y-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 rounded-2xl bg-primary/10">
                <Workflow className="h-10 w-10 text-primary" />
              </div>
              <h2 className="text-4xl font-bold text-foreground">Fluxograma</h2>
            </div>

            <Card className="border-2 border-primary/30">
              <CardHeader className="bg-gradient-to-r from-primary/10 to-transparent">
                <CardTitle>Processo de Criação de Cards</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="rounded-xl overflow-hidden border-2 border-border shadow-2xl">
                  <img 
                    src="/page_8.png" 
                    alt="Fluxograma do Processo" 
                    className="w-full h-auto"
                  />
                </div>
              </CardContent>
            </Card>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {[
                { step: "1", title: "Identificação do Problema", description: "Verificar se é erro ou regra do sistema. Confirmar ambiente (Dev, HMG, PRD)." },
                { step: "2", title: "Coleta de Informações", description: "Caminho do menu, Formulário/Aba, Descrição do Problema, Passo a Passo, Ambiente/Navegador/URL/Data e Hora." },
                { step: "3", title: "Critérios de Aceite", description: "Registrar no formato: Dado que... Quando... Então..." },
                { step: "4", title: "Preenchimento do Card", description: "Categoria, RF Dependente, Origem da Corretiva, RF Origem da Corretiva, T. Previsto (0), Atividade do Requisito." },
                { step: "5", title: "Validação Final", description: "Conferir campos preenchidos, Revisar descrição, Verificar passo a passo, Salvar e notificar responsável." },
              ].map((item, index) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="border-2 hover:border-primary/50 transition-all h-full">
                    <CardHeader className="bg-gradient-to-r from-primary/10 to-transparent">
                      <CardTitle className="flex items-center gap-3">
                        <span className="flex items-center justify-center w-10 h-10 rounded-full bg-primary text-primary-foreground text-lg font-bold shadow-lg">
                          {item.step}
                        </span>
                        <span className="text-lg">{item.title}</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-6">
                      <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>
      </div>
    </ManualLayout>
  );
}
