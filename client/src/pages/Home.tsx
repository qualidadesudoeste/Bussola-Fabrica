import { useLocation } from "wouter";
import { Header } from "@/components/Header";
import { SectionCard } from "@/components/SectionCard";
import { ResourceCard } from "@/components/ResourceCard";
import { VideoSection } from "@/components/VideoSection";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { ProgressBar } from "@/components/ProgressBar";
import { motion } from "framer-motion";
import { 
  Handshake, 
  Target, 
  Zap, 
  CheckCircle, 
  Users, 
  FileText, 
  Wrench, 
  Calendar, 
  BookOpen, 
  HelpCircle,
  Download,
  BookMarked,
  Lightbulb
} from "lucide-react";
import { LINKS } from "@/config/links";

export default function Home() {
  const [, setLocation] = useLocation();

  const sections = [
    {
      title: "Bem-vindo",
      description: "Comece por aqui! Conheça a Fábrica e seus valores",
      icon: Handshake,
      path: "/welcome",
      gradient: "from-blue-500/10 via-blue-500/5 to-transparent"
    },
    {
      title: "Valores & Cultura",
      description: "Princípios que guiam nossas ações",
      icon: Target,
      path: "/values",
      gradient: "from-purple-500/10 via-purple-500/5 to-transparent"
    },
    {
      title: "Maker Express",
      description: "Processo de desenvolvimento e gestão",
      icon: Zap,
      path: "/maker-express",
      gradient: "from-primary/10 via-primary/5 to-transparent"
    },
    {
      title: "Qualidade",
      description: "Padrões e processos de QA",
      icon: CheckCircle,
      path: "/quality",
      gradient: "from-green-500/10 via-green-500/5 to-transparent"
    },
    {
      title: "Papéis & Responsabilidades",
      description: "Conheça cada função na fábrica",
      icon: Users,
      path: "/roles",
      gradient: "from-orange-500/10 via-orange-500/5 to-transparent"
    },

    {
      title: "Ferramentas",
      description: "Sistemas e plataformas utilizadas",
      icon: Wrench,
      path: "/tools",
      gradient: "from-cyan-500/10 via-cyan-500/5 to-transparent"
    },
    {
      title: "Cerimônias & Reuniões",
      description: "Eventos regulares da fábrica",
      icon: Calendar,
      path: "/ceremonies",
      gradient: "from-indigo-500/10 via-indigo-500/5 to-transparent"
    },
    {
      title: "Guia Rápido do Novo Colaborador",
      description: "Primeiros passos na fábrica",
      icon: BookOpen,
      path: "/guide",
      gradient: "from-teal-500/10 via-teal-500/5 to-transparent"
    },
    {
      title: "Perguntas Frequentes",
      description: "Respostas para dúvidas comuns",
      icon: HelpCircle,
      path: "/faq",
      gradient: "from-amber-500/10 via-amber-500/5 to-transparent"
    },
  ];

  const resources = [
    {
      title: "Templates Maker Express",
      description: "Acesse todos os templates e formulários oficiais",
      icon: Download,
      color: "blue",
      link: "/templates"
    },
    {
      title: "Documenta\u00e7\u00e3o Completa",
      description: "Acesse a documenta\u00e7\u00e3o detalhada do procedimento",
      icon: BookMarked,
      color: "green",
      links: [
        { label: "Maker Express", url: LINKS.resources.documentation.url },
        { label: "Registro de Ponto", url: LINKS.resources.documentation.registroPonto }
      ]
    },
    {
      title: "Recursos & Materiais",
      description: "Materiais de apoio, guias e melhores pr\u00e1ticas",
      icon: Lightbulb,
      color: "purple",
      links: [
        { label: "Boas Pr\u00e1ticas Maker", url: "https://drive.google.com/file/d/1HhdjrfW6DBl7aa_3-LDFzIbrenRap3Ro/view?usp=sharing" },
        { label: "Checklist Qualidade", url: "https://docs.google.com/spreadsheets/d/1wRy5vj4_X42j2ayDpygmX25DjW3iplhqezY0dRvyZUk/edit?usp=sharing" },
        { label: "Checklist Maker Express", url: "https://docs.google.com/spreadsheets/d/1YgMbIN-2nKQ3u6WymlXgwKTbWhfEFCt7MM5tC6H9KXk/edit?usp=sharing" }
      ]
    },
  ];

  return (
    <div className="min-h-screen relative">
      <ProgressBar />
      <AnimatedBackground />
      
      <div className="container py-12 relative z-10 max-w-7xl">
        <Header />

        {/* Se\u00e7\u00e3o de V\u00eddeo Institucional */}
        <VideoSection videoUrl={LINKS.video.url} />

        {/* Seção de Recursos */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-16"
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
              Recursos Essenciais
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Acesse templates, documentação e materiais de apoio
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {resources.map((resource, index) => (
              <ResourceCard
                key={resource.title}
                {...resource}
                delay={index * 0.1}
              />
            ))}
          </div>
        </motion.div>

        {/* Seções de Navegação */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
              Explore a Bússola
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Navegue pelas seções e conheça todos os processos da fábrica
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {sections.map((section, index) => (
              <SectionCard
                key={section.path}
                title={section.title}
                description={section.description}
                icon={section.icon}
                gradient={section.gradient}
                onClick={() => setLocation(section.path)}
                delay={index * 0.05}
              />
            ))}
          </div>
        </motion.div>

        <footer className="text-center bg-white border border-border rounded-xl p-6 shadow-sm">
          <p className="text-sm text-muted-foreground">
            &copy; 2025 Fábrica de Software. Todos os direitos reservados.
          </p>
        </footer>
      </div>
    </div>
  );
}
