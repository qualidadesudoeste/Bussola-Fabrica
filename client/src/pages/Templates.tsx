import { SectionLayout } from "@/components/SectionLayout";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Download, ExternalLink, Search } from "lucide-react";
import { TEMPLATES, TEMPLATE_CATEGORIES } from "@/config/templates";
import { useState } from "react";

export default function Templates() {
  const [selectedCategory, setSelectedCategory] = useState<string>("Todos");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredTemplates = TEMPLATES.filter(template => {
    const matchesCategory = selectedCategory === "Todos" || template.category === selectedCategory;
    const matchesSearch = template.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <SectionLayout title="📋 Templates & Formulários">
      <p className="text-lg leading-relaxed mb-8 text-muted-foreground">
        Acesse todos os templates e formulários utilizados na Fábrica de Software. Baixe os documentos necessários para seu trabalho.
      </p>

      <div className="flex flex-col lg:flex-row gap-8 mt-10">
        {/* Menu Lateral */}
        <motion.aside
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:w-64 flex-shrink-0"
        >
          <div className="sticky top-24">
            {/* Campo de Busca */}
            <div className="mb-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Buscar templates..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 bg-white"
                />
              </div>
            </div>

            {/* Categorias */}
            <div className="bg-white border border-border rounded-xl p-4 shadow-sm">
              <h3 className="font-semibold text-sm text-muted-foreground mb-3 uppercase tracking-wide">
                Categorias
              </h3>
              <nav className="space-y-1">
                <button
                  onClick={() => setSelectedCategory("Todos")}
                  className={`w-full text-left px-3 py-2 rounded-lg transition-all ${
                    selectedCategory === "Todos"
                      ? "bg-primary text-primary-foreground font-medium shadow-sm"
                      : "hover:bg-accent text-foreground"
                  }`}
                >
                  Todos ({TEMPLATES.length})
                </button>
                {TEMPLATE_CATEGORIES.map((category) => {
                  const count = TEMPLATES.filter(t => t.category === category).length;
                  return (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`w-full text-left px-3 py-2 rounded-lg transition-all ${
                        selectedCategory === category
                          ? "bg-primary text-primary-foreground font-medium shadow-sm"
                          : "hover:bg-accent text-foreground"
                      }`}
                    >
                      {category} ({count})
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Info Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-6 bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20 rounded-xl p-4"
            >
              <p className="text-sm text-foreground">
                💡 <strong>Dica:</strong> Todos os templates são editáveis. Faça uma cópia antes de usar!
              </p>
            </motion.div>
          </div>
        </motion.aside>

        {/* Grid de Templates */}
        <div className="flex-1">
          <div className="mb-6 flex items-center justify-between">
            <h3 className="text-xl font-semibold text-foreground">
              {selectedCategory === "Todos" ? "Todos os Templates" : selectedCategory}
              <span className="ml-2 text-sm font-normal text-muted-foreground">
                ({filteredTemplates.length} {filteredTemplates.length === 1 ? "template" : "templates"})
              </span>
            </h3>
          </div>

          {filteredTemplates.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <p className="text-muted-foreground">Nenhum template encontrado.</p>
            </motion.div>
          ) : (
            <div className="grid gap-5">
              {filteredTemplates.map((template, index) => (
                <motion.div
                  key={template.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  whileHover={{ scale: 1.01, y: -2 }}
                >
                  <Card className="border-2 border-border hover:border-primary/40 hover:shadow-lg transition-all bg-white group">
                    <CardHeader className="p-6">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-start gap-4 flex-1">
                          <div className="text-4xl">{template.icon || "📄"}</div>
                          <div className="flex-1">
                            <CardTitle className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                              {template.title}
                            </CardTitle>
                            <CardDescription className="text-sm leading-relaxed mb-3">
                              {template.description}
                            </CardDescription>
                            <div className="flex items-center gap-2">
                              <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                                {template.category}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-col gap-2">
                          {template.downloadUrl && template.downloadUrl !== "#" ? (
                            <Button
                              size="sm"
                              onClick={() => window.open(template.downloadUrl, '_blank')}
                              className="gap-2"
                            >
                              <Download className="w-4 h-4" />
                              Baixar
                            </Button>
                          ) : (
                            <Button
                              size="sm"
                              variant="outline"
                              disabled
                              className="gap-2"
                            >
                              <Download className="w-4 h-4" />
                              Em breve
                            </Button>
                          )}
                          {template.previewUrl && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => window.open(template.previewUrl, '_blank')}
                              className="gap-2"
                            >
                              <ExternalLink className="w-4 h-4" />
                              Visualizar
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardHeader>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </SectionLayout>
  );
}
