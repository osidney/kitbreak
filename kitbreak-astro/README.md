# Kit Break — Site em Astro v7

Site institucional da **Kit Break**, fornecedora de kit lanche individual para empresas e eventos no Rio de Janeiro.

Desenvolvido com [Astro 7](https://astro.build) + [Tailwind CSS 4](https://tailwindcss.com), focado em performance, SEO e responsividade.

---

## 🚀 Tecnologias

- **Astro 7.x** — geração estática
- **Tailwind CSS 4.x** — estilização utilitária
- **TypeScript** — tipagem estática
- **Content Collections** — blog/publicações em Markdown
- **@astrojs/sitemap** — geração automática de sitemap
- **Google Fonts via Fontsource** — Montserrat, Poppins, Varela Round

---

## 📁 Estrutura do projeto

```
kitbreak-astro/
├── public/                  # Arquivos estáticos (robots.txt, imagens)
├── src/
│   ├── components/          # Componentes Astro reutilizáveis
│   │   ├── home/            # Seções da Home
│   │   ├── layout/          # Header, Footer, WhatsAppFloat
│   │   ├── seo/             # SEOMeta, SchemaOrg
│   │   └── ui/              # Button, Card, Section, Accordion, etc.
│   ├── content/             # Posts do blog em Markdown
│   ├── data/                # Dados do site, contato e menu
│   ├── layouts/             # Layout principal
│   ├── pages/               # Rotas do site
│   └── styles/              # Estilos globais + Tailwind
├── astro.config.mjs
└── package.json
```

---

## 📦 Instalação

```bash
npm install
```

## 🔧 Desenvolvimento

```bash
npm run dev
```

O servidor de desenvolvimento iniciará em `http://localhost:4321`.

## 🏗️ Build

```bash
npm run build
```

Os arquivos estáticos serão gerados em `dist/`.

## ✅ Preview do build

```bash
npm run preview
```

---

## 🗺️ Páginas do site

- `/` — Home
- `/kit-lanche/` — Kit Lanche Corporativo
- `/coffee-break-inteligente/` — Coffee Break
- `/cafe-da-manha-empresarial/` — Café da Manhã
- `/kit-lanche-escolar-3/` — Lanche Escolar
- `/kit-lanche-para-excursao-rj/` — Excursão de Ônibus
- `/kit-lanche-para-projeto-social/` — Projeto Social
- `/opcoes-de-kit-lanche/` — Opções de Lanche
- `/contato-kit-break/` — Contato
- `/sobre-a-kit-break/` — Sobre
- `/postagens-kit-break/` — Blog/Publicações
- `/postagens/[slug]/` — Post individual

---

## 🔍 SEO

- Meta tags Open Graph e Twitter
- Schema.org (Organization, WebSite, WebPage, AboutPage, ContactPage, Service, Article)
- Sitemap XML automático
- Robots.txt
- URLs canônicas
- Imagens com lazy loading

---

## 📱 Responsividade

Layout mobile-first, testado para:
- Mobile
- Tablet
- Desktop

---

## 🚀 Deploy

O projeto gera um site estático e pode ser publicado em:

- [Netlify](https://netlify.com)
- [Vercel](https://vercel.com)
- [Cloudflare Pages](https://pages.cloudflare.com)
- GitHub Pages
- Qualquer servidor de hospedagem estática

Basta fazer o upload da pasta `dist/`.
