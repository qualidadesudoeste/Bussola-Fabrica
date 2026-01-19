# 🚀 Guia Rápido - Bússola da Fábrica de Software

## Início Rápido em 5 Minutos

### 1️⃣ Instale o pnpm (se ainda não tiver)

```bash
npm install -g pnpm
```

### 2️⃣ Instale as dependências

```bash
cd bussola-fabrica
pnpm install
```

### 3️⃣ Inicie o servidor de desenvolvimento

```bash
pnpm dev
```

Acesse: `http://localhost:3000/Bussola-Fabrica/`

---

## 📦 Deploy no GitHub Pages

### Passo a Passo

1. **Gere o build:**
   ```bash
   pnpm build
   ```

2. **Acesse seu repositório no GitHub**

3. **Delete arquivos antigos** (se houver)

4. **Faça upload do conteúdo de `dist/public/`:**
   - Arraste TODOS os arquivos da pasta `dist/public/`
   - ⚠️ Arraste o **conteúdo**, não a pasta

5. **Configure GitHub Pages:**
   - Settings → Pages
   - Source: **Deploy from a branch**
   - Branch: **main** → Folder: **/ (root)**
   - Save

6. **Aguarde 1-3 minutos**

7. **Acesse:** `https://qualidadesudoeste.github.io/Bussola-Fabrica/`

---

## ⚙️ Personalizações Rápidas

### Alterar links de documentação

Edite: `client/src/config/links.ts`

```typescript
export const LINKS = {
  video: {
    url: "SUA-URL-AQUI",  // ← YouTube ou Vimeo
  },
  // ...
};
```

### Alterar templates

Edite: `client/src/config/templates.ts`

```typescript
{
  title: "KickOff",
  url: "SUA-URL-AQUI",  // ← Google Docs/Slides
  // ...
}
```

### Alterar cores

Edite: `client/src/index.css`

```css
:root {
  --primary: 262 83% 58%;  /* Roxo */
  /* ... outras cores */
}
```

---

## 🐛 Problemas Comuns

### Página em branco no GitHub Pages?

**Solução:** Verifique o `base` em `vite.config.ts`:

```typescript
base: '/Bussola-Fabrica/',  // Deve ser igual ao nome do repo
```

### Imagens não aparecem?

**Solução:** Certifique-se de que estão em `client/public/` antes do build

---

## 📞 Precisa de Ajuda?

Consulte o **README.md** completo para documentação detalhada.

---

**Boa sorte! 🚀**
