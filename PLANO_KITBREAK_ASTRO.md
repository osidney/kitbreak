# Plano de Implementação — Site Kit Break com Astro v7

## 1. Resumo do Escopo
Recriar o site da **Kit Break** (fornecedora de kit lanche individual no RJ) usando **Astro 7.x** com foco em:
- Layout moderno, responsivo e performático
- Excelente SEO técnico e semântico
- Experiência mobile-first
- Componentes reutilizáveis e fácil manutenção
- Replicação fiel do conteúdo das 11 páginas HTML fornecidas + home page

---

## 2. Páginas e Rotas

| Rota Astro | Página | Base de conteúdo |
|------------|--------|------------------|
| `/` | Home | Site online + HTML "Kit Lanche individual" |
| `/kit-lanche/` | Página de serviço | HTML "Kit Lanche Corporativo" |
| `/coffee-break-inteligente/` | Coffee Break | HTML Coffee Break |
| `/kit-lanche-para-projeto-social/` | Projeto Social | HTML Projeto Social |
| `/kit-lanche-escolar-3/` | Lanche Escolar | HTML Escolar |
| `/cafe-da-manha-empresarial/` | Café da Manhã | HTML Café da Manhã |
| `/kit-lanche-para-excursao-rj/` | Excursão de Ônibus | HTML Excursão |
| `/opcoes-de-kit-lanche/` | Opções de Lanche | HTML Opções |
| `/contato-kit-break/` | Contato | HTML Contato |
| `/sobre-a-kit-break/` | Sobre | HTML Sobre |
| `/postagens-kit-break/` | Publicações/Blog | HTML Publicações |
| `/postagens/[slug]/` | Post individual | Conteúdo será demonstrativo (mock) |

---

## 3. Stack e Ferramentas

- **Framework:** Astro 7.x (modo estático `output: 'static'`)
- **Estilização:** Tailwind CSS 4.x (nativo no Astro 7) + CSS modules para componentes específicos
- **Tipagem:** TypeScript (padrão Astro)
- **Ícones:** Lucide Icons (SVG leve)
- **Fontes:** Google Fonts via `@fontsource` ou `astro-font` (Montserrat, Poppins, Varela Round)
- **Imagens:** `@astrojs/image` / `<Image />` nativo do Astro com otimização automática
- **SEO:** `astro-seo` ou componente próprio + Schema.org em JSON-LD
- **Formulários:** Formulário HTML5 com envio via WhatsApp (formato de mensagem pré-preenchido) + Netlify Forms ou Formspree opcional
- **Analytics:** Slot pronto para Google Tag Manager (GTM-WFK42G5)

---

## 4. Design System

### Paleta de cores
- **Primária:** `#E50000` (vermelho marca — CTAs, destaques)
- **Secundária:** `#DEB305` (dourado — detalhes, gradientes)
- **Laranja:** `#FE7C00` (ícones/destaques)
- **Texto escuro:** `#1F2937`
- **Texto secundário:** `#4B5563`
- **Fundo claro:** `#F5F5F5`
- **Branco:** `#FFFFFF`

### Tipografia
- **Títulos:** Montserrat 600–700
- **Corpo:** Poppins 400–500
- **Subtítulos/destaques:** Varela Round 500

### Componentes visuais
- Header fixo com menu dropdown
- Hero com imagem de fundo + overlay + onda divisória
- Cards de serviço, vantagens e processo
- Carrossel de logos de clientes
- Galeria de fotos com lightbox
- Seção de depoimentos (TrustIndex/embed Google)
- Accordion de FAQ
- Formulário de orçamento
- Botão flutuante de WhatsApp
- Footer de 4 colunas

---

## 5. Arquitetura de Componentes

```
src/
├── components/
│   ├── ui/
│   │   ├── Button.astro
│   │   ├── Section.astro
│   │   ├── Card.astro
│   │   ├── Accordion.astro
│   │   └── Carousel.astro
│   ├── layout/
│   │   ├── Header.astro
│   │   ├── Footer.astro
│   │   └── WhatsAppFloat.astro
│   ├── home/
│   │   ├── Hero.astro
│   │   ├── ClientsCarousel.astro
│   │   ├── HowItWorks.astro
│   │   ├── Advantages.astro
│   │   ├── Gallery.astro
│   │   ├── Testimonials.astro
│   │   ├── FAQ.astro
│   │   └── QuoteForm.astro
│   └── seo/
│       ├── SchemaOrg.astro
│       └── SEOMeta.astro
├── layouts/
│   └── Layout.astro
├── pages/
│   ├── index.astro
│   ├── kit-lanche.astro
│   ├── coffee-break-inteligente.astro
│   ├── ...
│   └── postagens/
│       ├── index.astro
│       └── [slug].astro
├── content/
│   └── posts/
│       └── *.md        # Posts do blog em Markdown
├── styles/
│   └── global.css
├── data/
│   ├── menu.ts
│   ├── contact.ts
│   └── site.ts
└── assets/
    ├── images/
    └── fonts/
```

---

## 6. Etapas de Implementação

1. **Preparação do ambiente**
   - Instalar Node.js via Homebrew ou nvm
   - Criar projeto Astro 7 com `npm create astro@latest`
   - Configurar Tailwind CSS, TypeScript e estrutura de pastas

2. **Setup base**
   - Criar `Layout.astro` com metadados SEO, favicons, fontes e GTM
   - Criar Header responsivo com menu mobile e dropdown
   - Criar Footer e botão flutuante de WhatsApp

3. **Design system**
   - Configurar tokens de cores e tipografia no Tailwind
   - Criar componentes base (Button, Section, Card, Accordion)

4. **Home page**
   - Montar todas as seções (hero, clientes, como funciona, vantagens, galeria, depoimentos, FAQ, formulário)
   - Otimizar imagens do hero e galeria

5. **Páginas internas**
   - Replicar conteúdo de cada HTML fornecido
   - Adaptar para componentes reutilizáveis
   - Manter H1, metadados e estrutura semântica

6. **Blog/Publicações**
   - Criar coleção de posts em Markdown/Astro Content Collections
   - Listagem paginada e página individual de post

7. **SEO e Performance**
   - Sitemap (`@astrojs/sitemap`)
   - Robots.txt
   - Schema.org (Organization, LocalBusiness, WebSite, breadcrumbs)
   - Meta tags Open Graph e Twitter
   - Otimização de imagens e lazy loading
   - `font-display: swap` para fontes

8. **Formulários e integrações**
   - Formulário de contato/orçamento com validação
   - Redirecionamento para WhatsApp com mensagem pré-formatada
   - Slots prontos para futura integração com backend

9. **Testes e ajustes**
   - Verificar responsividade (mobile, tablet, desktop)
   - Rodar `astro build` e resolver erros
   - Auditar Core Web Vitals (compressão, imagens, CLS)

10. **Entrega**
    - Build estático em `dist/`
    - Instruções de deploy (Netlify, Vercel, Cloudflare Pages)
    - Documentação resumida no `README.md`

---

## 7. Decisões Técnicas

- **Astro estático:** máxima performance e SEO, sem JavaScript desnecessário no cliente.
- **Tailwind CSS:** agilidade no desenvolvimento e consistência visual.
- **Componentes `.astro`:** predominância de islands zero-JS; apenas interatividade essencial (menu mobile, accordion, carrossel) será hidratada com `client:*`.
- **Imagens:** usar componente `<Image />` do Astro com formatos modernos (WebP/AVIF) e srcset.
- **URLs:** manter as URLs amigáveis atuais para preservar SEO.

---

## 8. Entregáveis

- Projeto Astro 7 completo e funcional
- Build estático sem erros
- README com instruções de instalação, desenvolvimento e deploy
- Estrutura pronta para publicação

---

## 9. Prazo Estimado

Considerando a complexidade (12 páginas + blog + componentes + SEO), a implementação completa será feita em sequência nesta sessão, com entregas parciais a cada etapa concluída.
