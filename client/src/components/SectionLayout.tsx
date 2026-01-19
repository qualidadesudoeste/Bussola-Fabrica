import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { AnimatedBackground } from "./AnimatedBackground";
import { ProgressBar } from "./ProgressBar";
import { ReactNode } from "react";

interface SectionLayoutProps {
  title: string;
  children: ReactNode;
}

export function SectionLayout({ title, children }: SectionLayoutProps) {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen relative">
      <ProgressBar />
      <AnimatedBackground />
      
      <div className="container py-12 relative z-10 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white border border-border rounded-2xl shadow-sm p-8 md:p-12"
        >
          <Button
            variant="ghost"
            onClick={() => setLocation("/")}
            className="mb-8 -ml-2 hover:bg-accent"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar ao início
          </Button>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-8"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-3 tracking-tight">
              {title}
            </h2>
            <div className="h-1 w-20 bg-primary rounded-full" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="prose prose-lg max-w-none prose-headings:text-foreground prose-p:text-muted-foreground prose-strong:text-foreground"
          >
            {children}
          </motion.div>
        </motion.div>

        <footer className="mt-8 text-center bg-white border border-border rounded-xl p-6 shadow-sm">
          <p className="text-sm text-muted-foreground">
            &copy; 2025 Fábrica de Software. Todos os direitos reservados.
          </p>
        </footer>
      </div>
    </div>
  );
}
