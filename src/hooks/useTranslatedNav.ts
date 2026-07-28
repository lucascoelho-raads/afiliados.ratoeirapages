"use client";

import { useLanguage } from "@/contexts/LanguageContext";

export function useTranslatedNav() {
  const { t } = useLanguage();

  const translatedNavLinks = [
    {
      label: t("nav.company"),
      href: "#empresa",
      menu: {
        id: "empresa",
        columns: [
          {
            heading: t("nav.menu.aboutRatoeira"),
            items: [
              {
                label: t("nav.menu.whoWeAre"),
                description: t("nav.menu.whoWeAreDesc"),
                href: "/quem-somos",
              },
              {
                label: t("nav.menu.manifesto"),
                description: t("nav.menu.manifestoDesc"),
                href: "/quem-somos#manifesto",
              },
            ],
          },
          {
            heading: t("nav.menu.partnership"),
            accent: true,
            items: [
              {
                label: t("nav.menu.partnerships"),
                description: t("nav.menu.partnershipsDesc"),
                href: "/parcerias",
              },
            ],
          },
        ],
      },
    },
    {
      label: t("nav.solutions"),
      href: "#solucoes",
      menu: {
        id: "solucoes",
        columns: [
          {
            heading: t("nav.menu.byOperation"),
            items: [
              {
                label: t("nav.menu.ratoeiraPages"),
                description: t("nav.menu.ratoeiraPagesDesc"),
                href: "/solucoes/ratoeira-pages",
              },
            ],
          },
          {
            heading: t("nav.menu.integrationsAI"),
            items: [
              {
                label: t("nav.menu.connectionsAI"),
                description: t("nav.menu.connectionsAIDesc"),
                href: "/integracoes/conexoes-com-ia",
              },
            ],
          },
          {
            heading: t("nav.menu.quickAccess"),
            accent: true,
            items: [
              { label: t("nav.menu.viewBenefits"), href: "#solucoes" },
              { label: t("nav.menu.viewNumbers"), href: "#empresa" },
              { label: t("nav.menu.viewCases"), href: "#cases" },
              { label: t("nav.menu.talkToTeam"), href: "/fale-conosco" },
            ],
          },
        ],
      },
    },
    {
      label: t("nav.plans"),
      href: "/planos",
    },
    {
      label: t("nav.cases"),
      href: "/cases",
    },
    {
      label: t("nav.materials"),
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

  return translatedNavLinks;
}
