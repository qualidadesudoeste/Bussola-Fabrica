import { useState, useEffect } from "react";
import { Menu, X, Search, BookOpen, ArrowLeft, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLocation } from "wouter";
import { motion } from "framer-motion";

interface Section {
  id: string;
  title: string;
  subsections?: { id: string; title: string }[];
}

const sections: Section[] = [
  { id: "inicio", title: "Início" },
  { id: "boas-praticas", title: "Boas Práticas" },
  {
    id: "criacao-chatbot",
    title: "Criação via Chatbot",
    subsections: [
      { id: "passo-1", title: "Passo 1: Acessar Chatbot" },
      { id: "passo-2", title: "Passo 2: Anexar HU/RF" },
      { id: "passo-3", title: "Passo 3: Selecionar Tipo" },
      { id: "passo-4", title: "Passo 4: Processar" },
      { id: "passo-5", title: "Passo 5: Copiar HTML" },
      { id: "passo-6", title: "Passo 6: Colar no SIG" },
    ],
  },
  { id: "campos-identificacao", title: "Campos de Identificação" },
  { id: "projeto-status", title: "Projeto e Status" },
  { id: "classificacao", title: "Classificação" },
  { id: "planejamento", title: "Planejamento" },
  { id: "atividades", title: "Atividades do Requisito" },
  { id: "solucao", title: "Solução Dada" },
  { id: "anexos", title: "Anexos do Card" },
  { id: "fluxograma", title: "Fluxograma" },
];

interface ManualLayoutProps {
  children: React.ReactNode;
}

export default function ManualLayout({ children }: ManualLayoutProps) {
  const [, setLocation] = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeSection, setActiveSection] = useState("inicio");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 150;
      
      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetBottom = offsetTop + element.offsetHeight;
          
          if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const filteredSections = sections.filter((section) =>
    section.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header com gradiente */}
      <motion.header 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-primary via-purple-600 to-primary shadow-lg"
      >
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden text-white hover:bg-white/20"
            >
              {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-white/20 backdrop-blur-sm">
                <BookOpen className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-white">Manual de Criação de Cards</h1>
                <p className="text-xs text-white/80">Sistema Integrado Gerencial</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLocation("/quality")}
              className="gap-2 text-white hover:bg-white/20"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Voltar para Qualidade</span>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setLocation("/")}
              className="gap-2 text-white hover:bg-white/20"
            >
              <Home className="w-4 h-4" />
              <span className="hidden sm:inline">Início</span>
            </Button>
          </div>
        </div>
      </motion.header>

      <div className="flex pt-20">
        {/* Sidebar */}
        <motion.aside
          initial={{ x: -300 }}
          animate={{ x: sidebarOpen ? 0 : -300 }}
          transition={{ type: "spring", damping: 20 }}
          className={`fixed left-0 top-20 bottom-0 w-80 bg-card border-r border-border overflow-y-auto z-40 shadow-xl ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          } lg:translate-x-0`}
        >
          <div className="p-6 space-y-6">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Buscar seção..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-background border-2 focus:border-primary"
              />
            </div>

            {/* Navigation */}
            <nav className="space-y-2">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                Navegação
              </p>
              {filteredSections.map((section, index) => (
                <motion.div 
                  key={section.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <button
                    onClick={() => scrollToSection(section.id)}
                    className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                      activeSection === section.id
                        ? "bg-primary text-primary-foreground shadow-md"
                        : "text-foreground hover:bg-accent"
                    }`}
                  >
                    {section.title}
                  </button>
                  {section.subsections && activeSection === section.id && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="ml-4 mt-2 space-y-1"
                    >
                      {section.subsections.map((sub) => (
                        <button
                          key={sub.id}
                          onClick={() => scrollToSection(sub.id)}
                          className="w-full text-left px-4 py-2 rounded-md text-xs text-muted-foreground hover:bg-accent/50 hover:text-foreground transition-colors"
                        >
                          {sub.title}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </nav>
          </div>
        </motion.aside>

        {/* Main Content */}
        <main
          className={`flex-1 transition-all duration-300 ${
            sidebarOpen ? "lg:ml-80" : "ml-0"
          }`}
        >
          <div className="container max-w-5xl py-8 px-6">{children}</div>
        </main>
      </div>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}
