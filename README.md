# 🧭 Bússola da Fábrica de Software

Guia completo e interativo para onboarding e consulta permanente da Fábrica de Software, contendo processos, templates, ferramentas e documentação do procedimento Maker Express.

## 📋 Índice

- [Sobre o Projeto](#sobre-o-projeto)
- [Tecnologias Utilizadas](#tecnologias-utilizadas)
- [Pré-requisitos](#pré-requisitos)
- [Instalação e Configuração](#instalação-e-configuração)
- [Desenvolvimento](#desenvolvimento)
- [Build e Deploy](#build-e-deploy)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Personalização](#personalização)
- [Solução de Problemas](#solução-de-problemas)

## 🎯 Sobre o Projeto

A Bússola da Fábrica de Software é uma aplicação web moderna que centraliza:

- ✅ Processo completo Maker Express
- ✅ Manual de Criação de Cards
- ✅ Templates e formulários oficiais
- ✅ Documentação de cerimônias (Daily-E, Daily-C, Sprint Planning, etc.)
- ✅ Papéis e responsabilidades da equipe
- ✅ Ferramentas utilizadas (SIG, Discord, Google Drive, ChatGPT Pro)
- ✅ Recursos e materiais de apoio

## 🚀 Tecnologias Utilizadas

- **React 19** - Biblioteca JavaScript para interfaces
- **TypeScript** - Superset JavaScript com tipagem estática
- **Vite** - Build tool e dev server ultra-rápido
- **Tailwind CSS 4** - Framework CSS utility-first
- **Framer Motion** - Biblioteca de animações
- **Wouter** - Roteamento leve para React
- **shadcn/ui** - Componentes UI acessíveis e customizáveis
- **Lucide React** - Ícones modernos

## 📦 Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- **Node.js** 18.x ou superior
- **pnpm** 8.x ou superior (gerenciador de pacotes)

### Instalação do pnpm

```bash
npm install -g pnpm
```

## 🔧 Instalação e Configuração

### 1. Clone o repositório

```bash
git clone https://github.com/qualidadesudoeste/Bussola-Fabrica.git
cd Bussola-Fabrica
```

### 2. Instale as dependências

```bash
pnpm install
```

### 3. Configure variáveis de ambiente (opcional)

O projeto já vem com configurações padrão. Se necessário, crie um arquivo `.env` na raiz:

```env
# Exemplo de variáveis (já configuradas por padrão)
VITE_APP_TITLE="Fábrica de Software"
```

## 💻 Desenvolvimento

### Iniciar servidor de desenvolvimento

```bash
pnpm dev
```

O servidor será iniciado em `http://localhost:3000/Bussola-Fabrica/`

### Comandos disponíveis

```bash
pnpm dev          # Inicia servidor de desenvolvimento
pnpm build        # Gera build de produção
pnpm preview      # Visualiza build de produção localmente
pnpm lint         # Executa linter (se configurado)
```

## 📦 Build e Deploy

### Build para produção

```bash
pnpm build
```

Os arquivos otimizados serão gerados em `dist/public/`

### Deploy no GitHub Pages

#### Opção 1: Via Interface Web

1. Faça build do projeto: `pnpm build`
2. Acesse seu repositório no GitHub
3. Delete todos os arquivos atuais (se houver)
4. Faça upload de **todo o conteúdo** da pasta `dist/public/`
5. Vá em Settings → Pages
6. Configure Source: **Deploy from a branch**
7. Branch: **main** → Folder: **/ (root)**
8. Clique em Save
9. Aguarde 1-3 minutos para o deploy

#### Opção 2: Via Git

```bash
# Gere o build
pnpm build

# Navegue até a pasta de build
cd dist/public

# Inicialize git (se necessário)
git init
git add .
git commit -m "Deploy: Bússola da Fábrica"

# Adicione remote e faça push
git remote add origin https://github.com/qualidadesudoeste/Bussola-Fabrica.git
git branch -M main
git push -u origin main --force
```

### URL de Publicação

Após o deploy, o site estará disponível em:
```
https://qualidadesudoeste.github.io/Bussola-Fabrica/
```

### Alterando o nome do repositório

Se você renomear o repositório, **DEVE** atualizar o `base` path em `vite.config.ts`:

```typescript
export default defineConfig({
  base: '/NOVO-NOME-DO-REPOSITORIO/',
  // ... resto da configuração
});
```

Depois, gere novo build: `pnpm build`

## 📁 Estrutura do Projeto

```
bussola-fabrica/
├── client/                    # Código fonte do frontend
│   ├── public/               # Arquivos estáticos
│   │   ├── fluxograma.png
│   │   ├── page_*.png        # Imagens do manual
│   │   └── logo-sudoeste.png
│   ├── src/
│   │   ├── components/       # Componentes reutilizáveis
│   │   │   ├── ui/          # Componentes shadcn/ui
│   │   │   ├── Header.tsx
│   │   │   ├── ResourceCard.tsx
│   │   │   ├── SectionCard.tsx
│   │   │   ├── SectionLayout.tsx
│   │   │   ├── VideoSection.tsx
│   │   │   ├── AnimatedBackground.tsx
│   │   │   ├── ProgressBar.tsx
│   │   │   ├── ScrollToTop.tsx
│   │   │   └── ManualLayout.tsx
│   │   ├── config/          # Arquivos de configuração
│   │   │   ├── links.ts     # Links externos (EDITE AQUI)
│   │   │   └── templates.ts # Templates Maker Express
│   │   ├── contexts/        # Contextos React
│   │   │   └── ThemeContext.tsx
│   │   ├── hooks/           # Custom hooks
│   │   ├── lib/             # Utilitários
│   │   ├── pages/           # Páginas da aplicação
│   │   │   ├── Home.tsx
│   │   │   ├── Welcome.tsx
│   │   │   ├── Values.tsx
│   │   │   ├── MakerExpress.tsx
│   │   │   ├── Quality.tsx
│   │   │   ├── ManualQualidade.tsx
│   │   │   ├── Roles.tsx
│   │   │   ├── Templates.tsx
│   │   │   ├── Tools.tsx
│   │   │   ├── Ceremonies.tsx
│   │   │   ├── Guide.tsx
│   │   │   ├── FAQ.tsx
│   │   │   └── NotFound.tsx
│   │   ├── App.tsx          # Componente raiz e rotas
│   │   ├── main.tsx         # Entry point
│   │   ├── index.css        # Estilos globais e tema
│   │   └── const.ts         # Constantes da aplicação
│   └── index.html           # HTML base
├── dist/                     # Build de produção (gerado)
│   └── public/              # Arquivos para deploy
├── shared/                   # Código compartilhado
├── server/                   # Placeholder (não usado)
├── vite.config.ts           # Configuração do Vite
├── tailwind.config.ts       # Configuração do Tailwind
├── tsconfig.json            # Configuração do TypeScript
├── package.json             # Dependências e scripts
├── pnpm-lock.yaml          # Lock file do pnpm
├── README.md               # Este arquivo
└── DEPLOY_GITHUB_PAGES.md  # Guia de deploy
```

## 🎨 Personalização

### Alterar links de recursos

Edite `client/src/config/links.ts`:

```typescript
export const LINKS = {
  video: {
    url: "SUA-URL-DO-YOUTUBE-OU-VIMEO",  // ← Altere aqui
    placeholder: "client/hero/video-placeholder.ts"
  },
  resources: {
    documentation: {
      url: "URL-DO-MAKER-EXPRESS",
      registroPonto: "URL-DO-REGISTRO-PONTO"
    },
    materials: {
      url: "#"
    }
  }
};
```

### Alterar templates

Edite `client/src/config/templates.ts`:

```typescript
export const templates: Template[] = [
  {
    id: "kickoff",
    title: "KickOff",
    description: "Apresentação inicial do projeto",
    category: "Planejamento",
    url: "SUA-URL-AQUI",  // ← Altere aqui
    icon: "🚀"
  },
  // ... outros templates
];
```

### Alterar cores do tema

Edite `client/src/index.css`:

```css
@layer base {
  :root {
    --primary: 262 83% 58%;     /* Roxo principal */
    --secondary: 220 14% 96%;   /* Cinza claro */
    /* ... outras cores */
  }
}
```

### Adicionar nova página

1. Crie o componente em `client/src/pages/MinhaPage.tsx`
2. Adicione a rota em `client/src/App.tsx`:

```typescript
<Route path="/minha-page" component={MinhaPage} />
```

3. Adicione card de navegação em `client/src/pages/Home.tsx`

## 🐛 Solução de Problemas

### Página em branco após deploy

**Causa:** Base path incorreto no `vite.config.ts`

**Solução:** Verifique se o `base` corresponde ao nome do repositório:

```typescript
base: '/Bussola-Fabrica/',  // Deve ser igual ao nome do repo
```

### Imagens não aparecem

**Causa:** Imagens não foram copiadas para `dist/public/`

**Solução:** Certifique-se de que todas as imagens estão em `client/public/` antes do build

### Erro ao instalar dependências

**Causa:** Versão incompatível do Node.js ou pnpm

**Solução:**
```bash
node --version  # Deve ser 18.x ou superior
pnpm --version  # Deve ser 8.x ou superior
```

### Build muito lento

**Solução:** Limpe cache e reinstale:
```bash
rm -rf node_modules dist
pnpm install
pnpm build
```

## 📝 Atualizações Futuras

### Workflow recomendado

1. **Desenvolvimento local:**
   ```bash
   pnpm dev
   ```

2. **Teste suas alterações** no navegador

3. **Gere novo build:**
   ```bash
   pnpm build
   ```

4. **Faça commit e push:**
   ```bash
   git add .
   git commit -m "Descrição das alterações"
   git push origin main
   ```

5. **Deploy:** Faça upload do conteúdo de `dist/public/` para o GitHub

## 📞 Suporte

Para dúvidas ou problemas:
- Consulte a [documentação do Vite](https://vitejs.dev/)
- Consulte a [documentação do React](https://react.dev/)
- Consulte a [documentação do Tailwind CSS](https://tailwindcss.com/)

---

**Desenvolvido para a Fábrica de Software - Sudoeste Informática** 🚀
