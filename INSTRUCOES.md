# 📖 Instruções - Bússola da Fábrica de Software

## 🎯 Como Atualizar Links e Conteúdos

### 1. Atualizar Links de Recursos

Edite o arquivo `client/src/config/links.ts` para atualizar os links dos recursos:

```typescript
export const LINKS = {
  // Vídeo Institucional
  video: {
    url: "https://www.youtube.com/embed/SEU_VIDEO_ID",
  },

  // Recursos Essenciais
  resources: {
    templates: {
      url: "https://drive.google.com/file/d/...",
    },
    documentation: {
      url: "https://docs.google.com/document/d/...",
    },
    materials: {
      url: "https://drive.google.com/drive/folders/...",
    },
  },
};
```

### 2. Atualizar Estatísticas

Edite o arquivo `client/src/components/StatsSection.tsx`:

```typescript
const stats = [
  {
    icon: Users,
    value: "50+",  // ← Altere aqui
    label: "Colaboradores",
    color: "from-blue-500 to-blue-600"
  },
  // ... outros stats
];
```

### 3. Adicionar/Remover Seções

Para adicionar novas seções de navegação, edite `client/src/pages/Home.tsx`:

```typescript
const sections = [
  {
    title: "Nova Seção",
    description: "Descrição da nova seção",
    icon: IconName, // Importe de lucide-react
    path: "/nova-secao",
    gradient: "from-blue-500/10 via-blue-500/5 to-transparent"
  },
  // ... outras seções
];
```

### 4. Personalizar Cores

Edite `client/src/index.css` para alterar o tema de cores:

```css
:root {
  --primary: oklch(0.55 0.18 275); /* Cor principal */
  --background: oklch(0.99 0.005 290); /* Cor de fundo */
  /* ... outras cores */
}
```

## 🎨 Sugestões de Melhorias Implementadas

### ✅ Já Implementado

1. **Layout Dinâmico e Interativo**
   - Header com gradiente animado
   - Cards com hover effects elaborados
   - Microinterações em todos os elementos

2. **Seção de Vídeo Institucional**
   - Suporta YouTube, Vimeo e outros
   - Player responsivo
   - Placeholder visual quando sem vídeo

3. **Área de Recursos**
   - Links para templates
   - Link para documentação
   - Link para materiais de apoio

4. **Estatísticas da Empresa**
   - Métricas visuais
   - Animações ao hover
   - Totalmente customizável

5. **Sistema de Links Configurável**
   - Arquivo centralizado de configuração
   - Fácil manutenção
   - Sem necessidade de editar múltiplos arquivos

### 💡 Sugestões Adicionais

1. **Busca Global**
   - Adicionar campo de busca no header
   - Buscar por palavras-chave em todas as seções
   - Resultados em tempo real

2. **Modo Escuro**
   - Toggle para alternar entre temas
   - Salvar preferência do usuário
   - Transição suave entre temas

3. **Breadcrumbs**
   - Adicionar trilha de navegação
   - Facilitar retorno às páginas anteriores
   - Melhorar orientação do usuário

4. **Favoritos**
   - Permitir marcar seções importantes
   - Acesso rápido aos favoritos
   - Persistir no localStorage

5. **Notificações de Atualizações**
   - Badge "Novo" em seções atualizadas
   - Histórico de mudanças
   - Data da última atualização

6. **Exportar para PDF**
   - Botão para baixar seções em PDF
   - Versão otimizada para impressão
   - Incluir índice e sumário

7. **Feedback do Usuário**
   - Botão "Foi útil?" em cada seção
   - Coletar sugestões de melhoria
   - Analytics de uso

8. **Integração com Ferramentas**
   - Links diretos para Jira/Confluence
   - SSO (Single Sign-On)
   - Sincronização de conteúdo

9. **Versão Mobile App**
   - PWA (Progressive Web App)
   - Funciona offline
   - Instalável no celular

10. **Gamificação**
    - Progresso de leitura
    - Conquistas ao completar seções
    - Ranking de engajamento

## 🚀 Como Executar Localmente

```bash
# Instalar dependências
pnpm install

# Executar em desenvolvimento
pnpm dev

# Build para produção
pnpm build
```

## 📝 Estrutura de Arquivos

```
client/
├── src/
│   ├── components/       # Componentes reutilizáveis
│   │   ├── Header.tsx
│   │   ├── SectionCard.tsx
│   │   ├── ResourceCard.tsx
│   │   ├── VideoSection.tsx
│   │   └── StatsSection.tsx
│   ├── pages/           # Páginas da aplicação
│   │   ├── Home.tsx
│   │   ├── Welcome.tsx
│   │   ├── Values.tsx
│   │   └── ...
│   ├── config/          # Configurações
│   │   └── links.ts     # ← EDITE AQUI OS LINKS
│   └── index.css        # Estilos globais e tema
```

## 🎯 Próximos Passos Recomendados

1. **Adicione os links reais** no arquivo `client/src/config/links.ts`
2. **Atualize as estatísticas** em `client/src/components/StatsSection.tsx`
3. **Personalize as cores** se necessário em `client/src/index.css`
4. **Adicione conteúdo específico** nas páginas internas
5. **Teste em diferentes dispositivos** para garantir responsividade

## 📞 Suporte

Para dúvidas ou sugestões, entre em contato com a equipe de desenvolvimento.
