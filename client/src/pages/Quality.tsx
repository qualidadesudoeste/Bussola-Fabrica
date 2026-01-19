import { SectionLayout } from "@/components/SectionLayout";
import { CheckCircle, BookOpen } from "lucide-react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function Quality() {
  const [, setLocation] = useLocation();

  const qaProcesses = [
    { title: "Testes de Unidade", description: "Os desenvolvedores são responsáveis por escrever testes de unidade para garantir que o código funcione conforme o esperado." },
    { title: "Testes de Integração", description: "Testamos a integração entre os diferentes componentes do sistema para garantir que eles funcionem juntos sem problemas." },
    { title: "Testes de Sistema", description: "Realizamos testes de ponta a ponta para garantir que o sistema atenda a todos os requisitos." },
    { title: "Testes de Aceitação do Usuário (UAT)", description: "O cliente valida se o sistema atende às suas necessidades e expectativas." },
  ];

  return (
    <SectionLayout title="✓ Qualidade">
      <p className="text-lg leading-relaxed mb-8 text-muted-foreground">
        A qualidade é um pilar fundamental da nossa cultura. Temos um processo de QA rigoroso para garantir que nossos produtos atendam aos mais altos padrões de qualidade.
      </p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-10"
      >
        <div className="p-6 rounded-2xl bg-gradient-to-br from-primary/10 via-primary/5 to-transparent border-2 border-primary/30">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold text-foreground mb-2 flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-primary" />
                Manual para Criação de Cards
              </h3>
              <p className="text-sm text-muted-foreground">
                Guia completo com boas práticas, processos e instruções para criação de cards no SIG
              </p>
            </div>
            <Button
              onClick={() => setLocation("/manual-qualidade")}
              className="gap-2"
              size="lg"
            >
              <BookOpen className="w-4 h-4" />
              Acessar Manual
            </Button>
          </div>
        </div>
      </motion.div>

      <h3 className="text-2xl font-semibold text-foreground mt-10 mb-6">Processo de QA</h3>

      <div className="space-y-5">
        {qaProcesses.map((process, index) => (
          <motion.div
            key={process.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
            className="flex items-start gap-4 p-5 rounded-xl border border-border bg-white hover:shadow-md hover:border-primary/30 transition-all"
          >
            <div className="p-2 rounded-lg bg-primary/10 flex-shrink-0">
              <CheckCircle className="w-5 h-5 text-primary" strokeWidth={2} />
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-2 text-foreground">{process.title}</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">{process.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionLayout>
  );
}
