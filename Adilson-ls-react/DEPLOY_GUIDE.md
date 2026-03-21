# 🚀 Guia de Deploy Automático no Vercel

## Passo 1: Preparar o Repositório GitHub

### 1.1 Inicializar Git (se não houver)
```bash
cd c:\KeepVisionData\Adilson-ls\Adilson-ls-react
git init
git add .
git commit -m "feat: Initial commit - React Portfolio com Vite"
```

### 1.2 Criar Repositório no GitHub
1. Acesse [github.com/new](https://github.com/new)
2. Nome: `Adilson-ls-react`
3. Descrição: `Portfolio profissional com React e Vite`
4. Deixe público ou privado conforme preferir
5. Clique em "Create repository"

### 1.3 Conectar e Push
```bash
git remote add origin https://github.com/SEU_USUARIO/Adilson-ls-react.git
git branch -M main
git push -u origin main
```

---

## Passo 2: Conectar Vercel ao GitHub

### 2.1 Criar Conta/Login Vercel
1. Acesse [vercel.com/signup](https://vercel.com/signup)
2. Clique em "Continue with GitHub"
3. Autorize a Vercel a acessar sua conta GitHub

### 2.2 Criar Novo Projeto
1. Em Dashboard Vercel, clique em "Add New" → "Project"
2. Clique em "Import Git Repository"
3. Selecione `Adilson-ls-react` da lista
4. Clique em "Import"

### 2.3 Configurar Projeto
- **Project Name:** `adilson-ls-react`
- **Framework Preset:** Vite (detecta automaticamente)
- **Root Directory:** `./`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Install Command:** `npm install`

Clique em "Deploy" e aguarde (≈ 1-2 minutos)

---

## Passo 3: Deploy Automático com GitHub Actions (Opcional)

Se quiser workflow automático adicional:

### 3.1 Adicionar Secrets ao GitHub
1. Vá em **Settings** do repositório
2. **Secrets and variables** → **Actions**
3. Clique em "New repository secret" e adicione:

```
VERCEL_TOKEN
VERCEL_ORG_ID
VERCEL_PROJECT_ID
```

### 3.2 Obter os Valores
- **VERCEL_TOKEN:** Acesse [vercel.com/account/tokens](https://vercel.com/account/tokens)
  - Clique "Create"
  - Nome: `github-cicd`
  - Copie e cole no GitHub

- **VERCEL_ORG_ID e VERCEL_PROJECT_ID:**
  ```bash
  vercel login
  vercel link
  cat .vercel/project.json
  ```

### 3.3 Confirmar GitHub Actions
O arquivo `.github/workflows/deploy.yml` já está criado. Basta fazer um commit para testar:

```bash
git add .
git commit -m "ci: Add GitHub Actions workflow"
git push
```

---

## Passo 4: Testando o Deploy Automático

### Via Push
```bash
# Faça uma alteração
echo "<!-- Test deploy -->" >> src/components/Footer.jsx
git add .
git commit -m "test: Deploy automático"
git push origin main
```

**Resultado esperado:** Vercel inicia build automaticamente → Deploy em produção

### Via Pull Request
```bash
git checkout -b feature/test-pr
echo "<!-- Feature branch -->" >> src/App.jsx
git add .
git commit -m "feat: Test PR preview"
git push origin feature/test-pr
```

No GitHub, clique "Create Pull Request" e verá preview automático da Vercel nos comentários.

---

## 🎯 Checklist Final

- [ ] Repositório GitHub criado e sincronizado
- [ ] Conta Vercel criada e conectada ao GitHub
- [ ] Projeto importado na Vercel
- [ ] URL público gerado (ex: `adilson-ls-react.vercel.app`)
- [ ] Secrets do GitHub configurados (opcional)
- [ ] Teste de deploy realizado com sucesso

---

## 📊 Status do Deploy

Após cada push:
1. **GitHub Actions** executa workflow (opcional)
2. **Vercel** detecta mudanças e inicia build
3. **Vercel Preview** gerado para PRs
4. **Production** atualizado no `main`

---

## ❌ Troubleshooting

### Build falha
- Verificar `npm run build` local: `cd Adilson-ls-react && npm run build`
- Verificar `package.json` tem script `build`
- Verificar dependências: `npm install`

### Deploy não inicia
- Verificar conexão GitHub ↔ Vercel
- Reotorizar em Settings → Git → Deployments
- Fazer novo push para disparar

### Preview não aparece
- Aguardar 2-3 minutos
- Recarregar página do GitHub
- Verificar Vercel Cloud Status

---

## 🔗 Links Úteis

- [Vercel Docs](https://vercel  .com/docs)
- [GitHub Actions Docs](https://docs.github.com/en/actions)
- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html)
- [Seu Dashboard Vercel](https://vercel.com/dashboard)

---

## ✅ Conclusão

Seu portfólio agora está:
- ✅ Hospedado na Vercel
- ✅ Com deploy automático em cada push
- ✅ Com preview automático em PRs
- ✅ Monitorado por CI/CD
- ✅ Escalável para produção

**URL de Produção:** `https://adilson-ls-react.vercel.app`

Qualquer dúvida, consulte a documentação oficial da Vercel ou abra uma issue no GitHub.
