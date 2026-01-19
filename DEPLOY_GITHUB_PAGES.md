# 🚀 Deploy da Bússola da Fábrica de Software no GitHub Pages

Este guia explica como publicar a Bússola da Fábrica de Software no GitHub Pages usando o método "Deploy from branch".

## 📋 Pré-requisitos

- Conta no GitHub
- Git instalado localmente (opcional, pode usar interface web)

## 🔧 Passos para Publicação

### 1. Baixar os Arquivos de Build

Os arquivos de produção já foram gerados e estão no diretório `dist/public/`. Você precisa:

1. Baixar todo o projeto através do painel "Code" na interface
2. Ou baixar apenas a pasta `dist/public/` que contém os arquivos estáticos prontos

### 2. Criar Repositório no GitHub

1. Acesse [github.com](https://github.com)
2. Clique em **New repository**
3. Configure:
   - **Nome:** `bussola-fabrica-software` (ou outro nome de sua preferência)
   - **Visibilidade:** Public ou Private (ambos funcionam com GitHub Pages)
   - **Não** inicialize com README, .gitignore ou license
4. Clique em **Create repository**

### 3. Fazer Upload dos Arquivos

#### Opção A: Via Interface Web do GitHub

1. No repositório criado, clique em **uploading an existing file**
2. Arraste TODOS os arquivos da pasta `dist/public/` para a área de upload
   - ⚠️ **IMPORTANTE:** Arraste o **conteúdo** da pasta, não a pasta em si
   - Deve incluir: `index.html`, pasta `assets/`, todas as imagens `.png`, e o arquivo `.nojekyll`
3. Adicione uma mensagem de commit: "Initial commit - Bússola da Fábrica"
4. Clique em **Commit changes**

#### Opção B: Via Git (linha de comando)

```bash
# Navegue até a pasta dist/public
cd caminho/para/bussola-fabrica/dist/public

# Inicialize repositório git
git init

# Adicione todos os arquivos
git add .

# Faça o commit
git commit -m "Initial commit - Bússola da Fábrica"

# Adicione o remote (substitua SEU-USUARIO e NOME-DO-REPO)
git remote add origin https://github.com/SEU-USUARIO/NOME-DO-REPO.git

# Envie para o GitHub
git branch -M main
git push -u origin main
```

### 4. Configurar GitHub Pages

1. No repositório, vá em **Settings** (⚙️)
2. No menu lateral, clique em **Pages**
3. Em **Source**, selecione **Deploy from a branch**
4. Em **Branch**:
   - Selecione `main` (ou `master`)
   - Selecione `/root` (raiz do repositório)
5. Clique em **Save**

### 5. Aguardar Deploy

1. O GitHub Pages começará a fazer o deploy automaticamente
2. Aguarde 1-3 minutos
3. A URL do site aparecerá no topo da página Settings → Pages
4. Será algo como: `https://seu-usuario.github.io/bussola-fabrica-software/`

## ✅ Verificação

Acesse a URL fornecida pelo GitHub Pages. Você deve ver:
- ✅ Header roxo com "Fábrica de Software"
- ✅ Seção de vídeo institucional
- ✅ Cards de Recursos Essenciais
- ✅ Grid de navegação "Explore a Bússola"

## 🔄 Atualizações Futuras

Quando precisar atualizar o site:

1. Gere novo build: `pnpm build`
2. Faça upload dos novos arquivos de `dist/public/` para o repositório
3. O GitHub Pages atualizará automaticamente em 1-3 minutos

## 🐛 Solução de Problemas

### Site não carrega / Página em branco

**Problema:** Vite usa caminhos absolutos por padrão, que podem não funcionar em subpastas do GitHub Pages.

**Solução:** Se seu repositório não está em `usuario.github.io` (repositório raiz), você precisa:

1. Editar `vite.config.ts` e adicionar:
```typescript
export default defineConfig({
  base: '/nome-do-repositorio/',  // Adicione esta linha
  plugins,
  // ... resto da configuração
});
```

2. Gerar novo build: `pnpm build`
3. Fazer upload novamente

### Imagens não aparecem

**Problema:** Caminhos das imagens incorretos.

**Solução:** Verifique se todas as imagens estão na pasta `dist/public/` e foram enviadas para o GitHub.

### CSS não aplicado

**Problema:** Arquivo `.nojekyll` ausente.

**Solução:** Certifique-se de que o arquivo `.nojekyll` (vazio) está na raiz do repositório.

## 📞 Suporte

Para problemas específicos do GitHub Pages, consulte:
- [Documentação oficial do GitHub Pages](https://docs.github.com/pages)
- [Troubleshooting do GitHub Pages](https://docs.github.com/pages/getting-started-with-github-pages/troubleshooting-404-errors-for-github-pages-sites)

---

**Desenvolvido para a Fábrica de Software** 🚀
