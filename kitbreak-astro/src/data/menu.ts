export const MENU = [
  { label: 'Principal', href: '/' },
  {
    label: 'Kit Lanche',
    href: '/kit-lanche/',
    children: [
      { label: 'Coffee Break', href: '/coffee-break-inteligente/' },
      { label: 'Projeto Social', href: '/kit-lanche-para-projeto-social/' },
      { label: 'Lanche Escolar', href: '/kit-lanche-escolar-3/' },
      { label: 'Café da Manhã', href: '/cafe-da-manha-empresarial/' },
      { label: 'Lanche para Excursão', href: '/kit-lanche-para-excursao-rj/' },
    ],
  },
  { label: 'Opções de Lanche', href: '/opcoes-de-kit-lanche/' },
  { label: 'Contato', href: '/contato-kit-break/' },
  { label: 'Sobre a Kit Break', href: '/sobre-a-kit-break/' },
  { label: 'Publicações', href: '/postagens-kit-break/' },
] as const;
