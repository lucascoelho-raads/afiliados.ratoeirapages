export type NavItem = {
  label: string;
  description?: string;
  href?: string;
  disabled?: boolean;
};

export type NavColumn = {
  heading: string;
  items: NavItem[];
  accent?: boolean;
};

export type NavMenu = {
  id: string;
  columns: NavColumn[];
};

export type NavLink = {
  label: string;
  href?: string;
  menu?: NavMenu;
};

export const NAV_LINKS: NavLink[] = [
  {
    label: "Empresa",
    href: "#empresa",
    menu: {
      id: "empresa",
      columns: [
        {
          heading: "Sobre a Ratoeira",
          items: [
            {
              label: "Quem Somos",
              description: "Conheça nossa jornada e visão de produto.",
              href: "/quem-somos",
            },
            {
              label: "Manifesto",
              description: "A missão por trás do ecossistema Ratoeira Pages.",
              href: "/quem-somos#manifesto",
            },
          ],
        },
        {
          heading: "Parceria",
          accent: true,
          items: [
            {
              label: "Parcerias",
              description: "Vantagens exclusivas para parceiros certificados.",
              href: "/parcerias",
            },
          ],
        },
      ],
    },
  },
  {
    label: "Soluções",
    href: "#solucoes",
    menu: {
      id: "solucoes",
      columns: [
        {
          heading: "Por Operação",
          items: [
            {
              label: "Ratoeira Pages",
              description: "Páginas Conversivas",
              href: "/solucoes/ratoeira-pages",
            },
          ],
        },
        {
          heading: "Fonte de Tráfego",
          items: [],
        },
        {
          heading: "Integrações & IA",
          items: [
            {
              label: "Conexões com IA",
              description: "MCP em tempo real",
              href: "/integracoes/conexoes-com-ia",
            },
          ],
        },
        {
          heading: "Acesso Rápido",
          accent: true,
          items: [
            { label: "Ver Benefícios", href: "#solucoes" },
            { label: "Ver Números", href: "#empresa" },
            { label: "Ver Cases", href: "#cases" },
            { label: "Falar com Time", href: "/fale-conosco" },
          ],
        },
      ],
    },
  },
  {
    label: "Planos",
    href: "/planos",
  },
  {
    label: "Cases",
    href: "/cases",
  },
  {
    label: "Materiais",
    href: "#materiais",
    menu: {
      id: "materiais",
      columns: [
        {
          heading: "Central de Ajuda",
          items: [
            {
              label: "Central de Ajuda",
              description: "Fale com a nossa equipe.",
              href: "https://ratoeira-ads.gitbook.io/ratoeira-pages",
            },
          ],
        },
      ],
    },
  },
  {
    label: "Fale Conosco",
    href: "/fale-conosco",
  },
];
