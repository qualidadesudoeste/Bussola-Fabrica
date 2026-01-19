import { SectionLayout } from "@/components/SectionLayout";

export default function Welcome() {
  return (
    <SectionLayout title="👋 Bem-vindo">
      <div className="space-y-6">
        <p className="text-lg leading-relaxed text-muted-foreground">
          Bem-vindo à Fábrica de Software! Esta bússola é o seu guia de referência para navegar em nossos processos, cultura e ferramentas. O nosso objetivo é que você se sinta parte da equipe desde o primeiro dia e tenha tudo o que precisa para ter sucesso.
        </p>
        
        <p className="text-lg leading-relaxed text-muted-foreground">
          Aqui você encontrará informações sobre nossa metodologia de trabalho, valores organizacionais, papéis e responsabilidades, além de recursos práticos como templates, ferramentas e guias de processos.
        </p>

        <p className="text-lg leading-relaxed text-muted-foreground">
          Navegue pelas seções usando o menu principal e explore cada tópico no seu próprio ritmo. Esta bússola está sempre disponível para consulta, então não hesite em voltar sempre que precisar!
        </p>
      </div>
    </SectionLayout>
  );
}
