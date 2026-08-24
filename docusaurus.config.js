/**
 * Docusaurus config — Documentación OAuth de Zidigo
 *
 * Docs served at the site root (routeBasePath: "/") to match docs.zauru.com.
 */
const lightCodeTheme = require("prism-react-renderer").themes.github;
const darkCodeTheme = require("prism-react-renderer").themes.dracula;

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: "Documentación de Zidigo",
  tagline: "OAuth 2.1 y OpenID Connect para las aplicaciones de Intuitiva",
  url: "https://docs.zidigo.com",
  baseUrl: "/",
  trailingSlash: false,

  favicon: "img/favicon.svg",

  headTags: [
    { tagName: "meta", attributes: { name: "theme-color", content: "#102a2e" } },
    { tagName: "meta", attributes: { property: "og:type", content: "website" } },
    {
      tagName: "meta",
      attributes: { property: "og:site_name", content: "Documentación de Zidigo" },
    },
    {
      tagName: "meta",
      attributes: { property: "og:title", content: "Documentación OAuth de Zidigo" },
    },
    {
      tagName: "meta",
      attributes: {
        property: "og:description",
        content:
          "Guía de integración OAuth 2.1 / OpenID Connect del servidor de identidad Zidigo.",
      },
    },
    { tagName: "meta", attributes: { property: "og:locale", content: "es_GT" } },
    { tagName: "meta", attributes: { name: "twitter:card", content: "summary" } },
  ],

  projectName: "docs-zidigo",
  organizationName: "intuitiva",

  onBrokenLinks: "throw",
  markdown: {
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: "warn",
      onBrokenMarkdownImages: "ignore",
    },
  },
  themes: ["@docusaurus/theme-mermaid"],

  i18n: {
    defaultLocale: "es",
    locales: ["es"],
  },

  presets: [
    [
      "classic",
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: "/",
          sidebarPath: require.resolve("./sidebars.js"),
          showLastUpdateAuthor: false,
          showLastUpdateTime: false,
          editUrl: undefined,
        },
        theme: {
          customCss: require.resolve("./src/css/custom.css"),
        },
        blog: false,
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {
        defaultMode: "light",
        disableSwitch: false,
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: "Documentación OAuth",
        logo: {
          alt: "Zidigo",
          src: "img/logo.svg",
          srcDark: "img/logo-dark.svg",
        },
        items: [
          {
            to: "/guia-rapida",
            label: "Guía rápida",
            position: "left",
          },
          {
            to: "/protocolo",
            label: "Protocolo",
            position: "left",
          },
          {
            href: "https://zidigo.com",
            label: "Zidigo",
            position: "left",
          },
        ],
      },
      footer: {
        style: "light",
        links: [
          {
            title: "Empezar",
            items: [
              { label: "Introducción", to: "/introduccion" },
              { label: "Guía rápida", to: "/guia-rapida" },
              { label: "Entornos", to: "/introduccion/entornos" },
            ],
          },
          {
            title: "Protocolo",
            items: [
              { label: "Authorization code", to: "/protocolo/authorization-code" },
              { label: "JWT frente a opaco", to: "/protocolo/jwt-vs-opaco" },
              { label: "Claims", to: "/protocolo/claims" },
            ],
          },
          {
            title: "Integración",
            items: [
              { label: "Tipos de cliente", to: "/clientes" },
              { label: "Verificar tokens", to: "/verificar-tokens" },
              { label: "API de usuarios", to: "/api-usuarios" },
              { label: "Migración", to: "/migracion" },
            ],
          },
        ],
        copyright: `Creado con ❤ por <a href="https://www.intuitiva.solutions">Intuitiva</a>. © Intuitiva, S.A. 2010 - ${new Date().getFullYear()}. Derechos reservados.`,
      },
      prism: {
        theme: lightCodeTheme,
        darkTheme: darkCodeTheme,
        additionalLanguages: ["bash", "http", "json"],
      },
    }),
};

module.exports = config;
