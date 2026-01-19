import { SectionLayout } from "@/components/SectionLayout";
import { motion } from "framer-motion";

export default function Guide() {
  const steps = [
    { title: "Leia a Bússola", description: "Familiarize-se com nossos processos, cultura e ferramentas." },
    { title: "Conheça a Equipe", description: "Apresente-se à sua equipe e aos demais colaboradores." },
    { title: "Configure suas Ferramentas", description: "Siga as instruções para configurar suas contas e ferramentas de trabalho." },
    { title: "Participe das Cerimônias", description: "Observe e participe das cerimônias ágeis para entender nosso ritmo de trabalho." },
    { title: "Peça Ajuda", description: "Não hesite em pedir ajuda se tiver alguma dúvida ou dificuldade." },
  ];

  return (
    <SectionLayout title="📖 Guia Rápido do Novo Colaborador">
      <div className="space-y-5 mt-8">
        {steps.map((step, index) => (
          <motion.div
            key={step.title}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
            whileHover={{ x: 4 }}
            className="flex items-start gap-5 p-6 rounded-xl border border-border bg-white hover:shadow-md hover:border-primary/30 transition-all"
          >
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary text-primary-foreground font-bold flex-shrink-0 text-lg">
              {index + 1}
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-2 text-foreground">{step.title}</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionLayout>
  );
}
