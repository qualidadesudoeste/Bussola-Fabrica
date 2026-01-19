import { SectionLayout } from "@/components/SectionLayout";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { motion } from "framer-motion";
import { HelpCircle } from "lucide-react";

export default function FAQ() {
  const faqs = [
    {
      question: "Como faço para solicitar férias?",
      answer: "As solicitações de férias devem ser feitas através do nosso sistema de RH.",
    },
    {
      question: "Qual é o nosso horário de trabalho?",
      answer: "Temos um horário de trabalho flexível, mas esperamos que todos estejam disponíveis para as cerimônias ágeis.",
    },
    {
      question: "Como posso dar feedback?",
      answer: "Incentivamos o feedback contínuo. Você pode dar feedback diretamente ao seu gestor, na retrospectiva ou através da nossa ferramenta de feedback anônimo.",
    },
  ];

  return (
    <SectionLayout title="❓ Perguntas Frequentes">
      <div className="grid gap-5 mt-8">
        {faqs.map((faq, index) => (
          <motion.div
            key={faq.question}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
            whileHover={{ scale: 1.01 }}
          >
            <Card className="border border-border hover:border-primary/30 hover:shadow-md transition-all bg-white">
              <CardHeader className="p-6">
                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-lg bg-primary/10 flex-shrink-0">
                    <HelpCircle className="w-5 h-5 text-primary" strokeWidth={2} />
                  </div>
                  <div>
                    <CardTitle className="text-lg font-semibold text-primary mb-2">{faq.question}</CardTitle>
                    <CardDescription className="text-sm leading-relaxed">{faq.answer}</CardDescription>
                  </div>
                </div>
              </CardHeader>
            </Card>
          </motion.div>
        ))}
      </div>
    </SectionLayout>
  );
}
