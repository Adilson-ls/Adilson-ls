# ✅ Quick Deploy Checklist

## Antes de começar

- [ ] Node.js 18+ instalado
- [ ] Git instalado e configurado
- [ ] Conta GitHub criada
- [ ] Conta Vercel criada

## Setup Local (5 min)

```bash
cd c:\KeepVisionData\Adilson-ls\Adilson-ls-react
npm install
npm run dev
```

Verifique em `http://localhost:5173` se roda localmente.

## GitHub (5 min)

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/SEU_USER/Adilson-ls-react.git
git branch -M main
git push -u origin main
```

## Vercel Deploy (5 min)

1. Acesse [vercel.com/new](https://vercel.com/new)
2. Selecione repositório GitHub
3. Deixe configurações padrão (Vite detecta automaticamente)
4. Clique "Deploy"
5. Aguarde ≈ 1-2 min

**Pronto! 🎉** URL será: `https://adilson-ls-react.vercel.app`

## Deploy Automático

Cada `git push` no `main` fará deploy automático na Vercel.

```bash
# Edite um arquivo
echo "<!-- Teste -->" >> src/App.jsx

# Push
git add .
git commit -m "Test auto deploy"
git push

# Vercel faz deploy automaticamente ✨
```

## Troubleshooting Rápido

| Problema | Solução |
|----------|---------|
| Build falha | `npm run build` local primeiro |
| Deploy não inicia | Reconecte GitHub → Vercel em Settings |
| Lenta | Rodas `npm run prod` para testar build |

## Próximas Features

- [ ] Adicionar testes (Vitest)
- [ ] TypeScript
- [ ] Preload de imagens
- [ ] Service Worker (PWA)
- [ ] Analytics (Vercel Web Analytics)

---

**Tempo total estimado:** ⏱️ 15 minutos

Boa sorte! 🚀
