import { SectionLayout } from "@/components/SectionLayout";
import { ExternalLink, Wrench } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

interface Tool {
  name: string;
  description: string;
  url?: string;
  icon: string;
}

export default function Tools() {
  const tools: Tool[] = [
    {
      name: "SIG",
      description: "Sistema de gestão de projetos da Sudoeste Informática",
      url: "https://sig.sudoesteinformatica.com.br/sig_v2/open.do?sys=SIG",
      icon: "🎯"
    },
    {
      name: "Discord",
      description: "Plataforma de comunicação da equipe",
      url: "https://discord.gg/MDSfzsdt",
      icon: "💬"
    },
    {
      name: "Google Drive",
      description: "Armazenamento e compartilhamento de documentos",
      url: "https://drive.google.com",
      icon: "📁"
    },
    {
      name: "ChatGPT Pro",
      description: "Assistente de IA para desenvolvimento e suporte",
      url: "https://chat.openai.com",
      icon: "🤖"
    },
  ];

  return (
    <SectionLayout title="🛠️ Ferramentas">
      <p className="text-lg text-muted-foreground mb-8">
        Sistemas e plataformas utilizadas pela Fábrica de Software
      </p>

      <div className="grid gap-6 md:grid-cols-2">
        {tools.map((tool, index) => (
          <motion.div
            key={tool.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            whileHover={{ y: -4, scale: 1.02 }}
            className="group relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-white to-gray-50/50 p-6 hover:shadow-xl hover:border-primary/30 transition-all"
          >
            {/* Ícone decorativo */}
            <div className="absolute -right-6 -top-6 text-8xl opacity-5 group-hover:opacity-10 transition-opacity">
              {tool.icon}
            </div>

            {/* Conteúdo */}
            <div className="relative">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="text-4xl">{tool.icon}</div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                      {tool.name}
                    </h3>
                  </div>
                </div>
                <Wrench className="w-5 h-5 text-primary/40" />
              </div>

              <p className="text-muted-foreground mb-4 leading-relaxed">
                {tool.description}
              </p>

              {tool.url && (
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all"
                  onClick={() => window.open(tool.url, '_blank')}
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Acessar Ferramenta
                </Button>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Dica de uso */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-8 p-6 rounded-xl bg-blue-50 border border-blue-200"
      >
        <div className="flex items-start gap-3">
          <div className="text-2xl">💡</div>
          <div>
            <h4 className="font-semibold text-blue-900 mb-2">Dica</h4>
            <p className="text-sm text-blue-700 leading-relaxed">
              Mantenha suas credenciais de acesso seguras e não compartilhe com pessoas não autorizadas. 
              Em caso de dúvidas sobre o uso de qualquer ferramenta, consulte o Líder Técnico ou Gerente de Projetos.
            </p>
          </div>
        </div>
      </motion.div>
    </SectionLayout>
  );
}
