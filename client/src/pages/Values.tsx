import { SectionLayout } from "@/components/SectionLayout";
import { motion } from "framer-motion";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function Values() {
  const values = [
    {
      title: "Qualidade",
      description: "Buscamos a excelência em tudo o que fazemos, desde o código que escrevemos até a forma como nos comunicamos.",
    },
    {
      title: "Colaboração",
      description: "Acreditamos que juntos somos mais fortes. Incentivamos a colaboração e a troca de conhecimento entre as equipes.",
    },
    {
      title: "Transparência",
      description: "Somos abertos e honestos em nossas comunicações. Acreditamos que a transparência gera confiança e nos ajuda a tomar as melhores decisões.",
    },
    {
      title: "Inovação",
      description: "Estamos sempre em busca de novas e melhores maneiras de fazer as coisas. Incentivamos a criatividade e a experimentação.",
    },
    {
      title: "Foco no Cliente",
      description: "O sucesso do nosso cliente é o nosso sucesso. Trabalhamos em estreita colaboração com nossos clientes para entender suas necessidades e entregar soluções que superem suas expectativas.",
    },
  ];

  return (
    <SectionLayout title="🎯 Valores & Cultura">
      <p className="text-lg leading-relaxed mb-8 text-muted-foreground">
        Nossos valores são os pilares que sustentam nossa cultura e guiam nossas ações diárias. Eles são a base de como trabalhamos, nos comunicamos e entregamos resultados.
      </p>

      <div className="grid gap-5 mt-10">
        {values.map((value, index) => (
          <motion.div
            key={value.title}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            whileHover={{ x: 4 }}
          >
            <Card className="border-l-4 border-l-primary bg-white hover:shadow-md transition-all">
              <CardHeader className="p-6">
                <CardTitle className="text-xl font-semibold text-primary mb-2">{value.title}</CardTitle>
                <CardDescription className="text-base leading-relaxed text-muted-foreground">{value.description}</CardDescription>
              </CardHeader>
            </Card>
          </motion.div>
        ))}
      </div>
    </SectionLayout>
  );
}
