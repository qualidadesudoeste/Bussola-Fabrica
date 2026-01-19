import { motion } from "framer-motion";
import { LucideIcon, ExternalLink, Sparkles, ChevronDown } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useLocation } from "wouter";

interface ResourceLink {
  label: string;
  url: string;
}

interface ResourceCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  link?: string;
  links?: ResourceLink[];
  delay?: number;
  color?: string;
}

export function ResourceCard({ title, description, icon: Icon, link, links, delay = 0, color = "primary" }: ResourceCardProps) {
  const [showDropdown, setShowDropdown] = useState(false);
  
  const colorClasses = {
    primary: {
      bg: "from-primary/15 via-primary/10 to-primary/5",
      border: "border-primary/30 hover:border-primary/60",
      icon: "text-primary bg-primary/15",
      glow: "group-hover:shadow-primary/20"
    },
    blue: {
      bg: "from-blue-500/15 via-blue-500/10 to-blue-500/5",
      border: "border-blue-500/30 hover:border-blue-500/60",
      icon: "text-blue-600 bg-blue-500/15",
      glow: "group-hover:shadow-blue-500/20"
    },
    green: {
      bg: "from-green-500/15 via-green-500/10 to-green-500/5",
      border: "border-green-500/30 hover:border-green-500/60",
      icon: "text-green-600 bg-green-500/15",
      glow: "group-hover:shadow-green-500/20"
    },
    purple: {
      bg: "from-purple-500/15 via-purple-500/10 to-purple-500/5",
      border: "border-purple-500/30 hover:border-purple-500/60",
      icon: "text-purple-600 bg-purple-500/15",
      glow: "group-hover:shadow-purple-500/20"
    },
  };

  const colors = colorClasses[color as keyof typeof colorClasses];

  const [, setLocation] = useLocation();

  const handleClick = () => {
    if (links && links.length > 0) {
      setShowDropdown(!showDropdown);
    } else if (link) {
      // Verifica se é link interno ou externo
      if (link.startsWith('/')) {
        setLocation(link);
      } else {
        window.open(link, '_blank');
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -8, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="relative"
    >
      <Card 
        className={`h-full border-2 bg-gradient-to-br ${colors.bg} ${colors.border} hover:shadow-2xl ${colors.glow} transition-all duration-300 group cursor-pointer relative overflow-hidden`}
        onClick={handleClick}
      >
        {/* Padrão decorativo de fundo */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, currentColor 0.5px, transparent 0)',
            backgroundSize: '30px 30px',
            opacity: 0.05
          }} />
        </div>

        {/* Brilho animado */}
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-100"
          initial={false}
          animate={{ 
            background: [
              'radial-gradient(circle at 0% 0%, rgba(139, 92, 246, 0.15) 0%, transparent 50%)',
              'radial-gradient(circle at 100% 100%, rgba(139, 92, 246, 0.15) 0%, transparent 50%)',
              'radial-gradient(circle at 0% 0%, rgba(139, 92, 246, 0.15) 0%, transparent 50%)',
            ]
          }}
          transition={{ duration: 4, repeat: Infinity }}
        />

        <CardHeader className="p-7 relative z-10">
          <div className="flex items-start justify-between mb-5">
            <motion.div 
              className={`p-4 rounded-2xl ${colors.icon} group-hover:scale-110 transition-all duration-300 shadow-lg relative`}
              whileHover={{ rotate: [0, -10, 10, -10, 0] }}
              transition={{ duration: 0.5 }}
            >
              {/* Glow effect no ícone */}
              <div className="absolute inset-0 rounded-2xl bg-current opacity-20 blur-xl group-hover:opacity-30 transition-opacity" />
              <Icon className="w-7 h-7 relative z-10" strokeWidth={2.5} />
            </motion.div>
            {(link || (links && links.length > 0)) && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileHover={{ opacity: 1, scale: 1 }}
                className="opacity-0 group-hover:opacity-100 transition-all"
              >
                {links && links.length > 0 ? (
                  <ChevronDown className={`w-5 h-5 transition-transform ${showDropdown ? 'rotate-180' : ''}`} />
                ) : (
                  <ExternalLink className="w-4 h-4" />
                )}
              </motion.div>
            )}
          </div>
          
          <CardTitle className="text-xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors flex items-center gap-2">
            {title}
            <Sparkles className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-primary" />
          </CardTitle>
          
          <CardDescription className="text-sm leading-relaxed text-muted-foreground">
            {description}
          </CardDescription>
          
          {(link || (links && links.length > 0)) && (
            <div className="mt-5 pt-5 border-t border-border/50">
              <p className="text-xs text-muted-foreground flex items-center gap-2 group-hover:text-primary transition-colors">
                {links && links.length > 0 ? (
                  <>
                    <ChevronDown className="w-3.5 h-3.5" />
                    <span className="font-medium">Clique para ver opções</span>
                  </>
                ) : (
                  <>
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span className="font-medium">Clique para acessar</span>
                  </>
                )}
              </p>
            </div>
          )}
        </CardHeader>
      </Card>

      {/* Dropdown de links */}
      {links && links.length > 0 && showDropdown && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="absolute top-full left-0 right-0 mt-2 z-50"
        >
          <Card className="border-2 border-border shadow-2xl bg-background/95 backdrop-blur-sm">
            <div className="p-2 space-y-1">
              {links.map((linkItem, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  className="w-full justify-start gap-2 hover:bg-accent"
                  onClick={(e) => {
                    e.stopPropagation();
                    window.open(linkItem.url, '_blank');
                  }}
                >
                  <ExternalLink className="w-4 h-4" />
                  {linkItem.label}
                </Button>
              ))}
            </div>
          </Card>
        </motion.div>
      )}
    </motion.div>
  );
}
