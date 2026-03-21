# 🚀 Adilson LS - Portfolio React + Vite

Portfolio profissional construído com React, Vite e componentes modularizados.

## ✨ Features

- ⚡ **Vite** - Build rápido e desenvolvimento otimizado
- ⚛️ **React 18** - Componentes modernos e hooks
- 🎨 **CSS Moderno** - Responsivo e performático
- 📦 **Componentes separados** - Clean Code e escalabilidade
- 🚀 **Deploy automático** - Vercel com CI/CD

## 🛠️ Instalação

```bash
npm install
```

## 📍 Desenvolvimento Local

```bash
npm run dev
```

Abra [http://localhost:5173](http://localhost:5173) no navegador.

## 🏗️ Build para Produção

```bash
npm run build
```

Build otimizado será gerado em `dist/`.

## 📤 Deploy no Vercel

### Opção 1: CLI Vercel (Recomendado)

```bash
npm install -g vercel
vercel login
vercel
```

### Opção 2: GitHub Integration (Recomendado para CI/CD)

1. **Push no GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/seu-usuario/Adilson-ls-react.git
   git push -u origin main
   ```

2. **Conectar ao Vercel:**
   - Acesse [vercel.com](https://vercel.com)
   - Clique em "New Project"
   - Selecione o repositório GitHub
   - Deixe as configurações padrão (Vite + React automáticos)
   - Clique em "Deploy"

3. **Deploy automático:**
   - Cada `git push` no `main` fará deploy automático
   - Pull requests terão preview automaticamente

### Opção 3: Manual Upload

```bash
npm run build
vercel --prod
```

## 📁 Estrutura do Projeto

```
src/
├── App.jsx              # Componente raiz
├── main.jsx             # Entrada
├── style.css            # Estilos globais
├── data.js              # Dados centralizados
└── components/
    ├── Navbar.jsx
    ├── Hero.jsx
    ├── About.jsx
    ├── Services.jsx
    ├── Skills.jsx
    ├── Projects.jsx
    ├── Contact.jsx
    ├── Footer.jsx
    └── index.js          # Barrel export
```

## 🔐 Variáveis de Ambiente

Crie `.env.local` na raiz:

```env
VITE_APP_NAME=Adilson LS Portfolio
```

## 🎯 Configurações Vercel

O arquivo `vercel.json` contém:
- Build command: `npm run build`
- Output directory: `dist`
- Framework: Vite
- GitHub integration habilitada

## 📊 Performance

- ✅ Build otimizado com treeshaking
- ✅ Lazy loading automático
- ✅ CSS minificado
- ✅ Images otimizadas

## 🔄 Fluxo CI/CD

```
Push GitHub → Vercel builds → Tests → Deploy automático → Live 🎉
```

## 📞 Contato

- **Email:** adilsonl677@gmail.com
- **GitHub:** [Adilson-ls](https://github.com/Adilson-ls)
- **LinkedIn:** [Adilson de Lima Santos](https://www.linkedin.com/in/adilson-de-lima-santos-16867b144)

## 📝 Licença

MIT
