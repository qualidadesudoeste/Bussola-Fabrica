import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useState } from "react";

interface VideoSectionProps {
  videoUrl?: string;
}

export function VideoSection({ videoUrl }: VideoSectionProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="mb-12"
    >
      <div className="text-center mb-8">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
          Conheça Nossa Fábrica
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Assista ao vídeo e entenda como trabalhamos
        </p>
      </div>

      <Card className="overflow-hidden border-2 border-border hover:border-primary/30 transition-all group relative">
        {/* Decorative gradient border effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-purple-500/20 to-primary/20 opacity-0 group-hover:opacity-100 transition-opacity blur-xl" />
        
        <div className="relative aspect-video bg-gradient-to-br from-primary/5 to-primary/10">
          {videoUrl ? (
            <iframe
              src={videoUrl}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              {/* Animated background pattern */}
              <div className="absolute inset-0 opacity-5">
                <div className="absolute inset-0" style={{
                  backgroundImage: 'radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)',
                  backgroundSize: '40px 40px'
                }} />
              </div>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsPlaying(!isPlaying)}
                className="relative z-10"
              >
                <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl animate-pulse" />
                <div className="relative flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-primary to-primary/80 text-primary-foreground shadow-2xl group-hover:shadow-primary/50 transition-all">
                  <Play className="w-10 h-10 ml-1" fill="currentColor" />
                </div>
              </motion.button>

              <div className="absolute bottom-8 left-8 right-8 text-center">
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="text-sm text-muted-foreground bg-white/90 backdrop-blur-sm rounded-xl px-6 py-3 inline-block shadow-sm border border-border"
                >
                  📹 Adicione o link do vídeo em <code className="text-xs bg-accent px-2 py-1 rounded">client/src/config/links.ts</code>
                </motion.p>
              </div>
            </div>
          )}
        </div>
      </Card>
    </motion.div>
  );
}
