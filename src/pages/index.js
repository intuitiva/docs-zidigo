import React from "react";
import useBaseUrl from "@docusaurus/useBaseUrl";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import Layout from "@theme/Layout";
import ThemedImage from "@theme/ThemedImage";
import Icon from "../components/Icon";

const GROUPS = [
  {
    key: "empezar",
    label: "Empezar",
    sections: [
      { href: "/introduccion", title: "Introducción", icon: "circle-info" },
      { href: "/guia-rapida", title: "Guía rápida", icon: "rocket" },
    ],
  },
  {
    key: "protocolo",
    label: "Protocolo",
    sections: [
      { href: "/protocolo", title: "OAuth 2.1 / OIDC", icon: "lock" },
      { href: "/organizaciones", title: "Organizaciones", icon: "users" },
    ],
  },
  {
    key: "integracion",
    label: "Integración",
    sections: [
      { href: "/clientes", title: "Tipos de cliente", icon: "cubes" },
      { href: "/verificar-tokens", title: "Verificar tokens", icon: "shield-halved" },
      { href: "/api-usuarios", title: "API de usuarios", icon: "user-gear" },
    ],
  },
  {
    key: "ecosistema",
    label: "Ecosistema",
    sections: [
      { href: "/migracion", title: "Migración desde cirio-oauth", icon: "arrows-rotate" },
      { href: "/limitaciones", title: "Limitaciones y roadmap", icon: "triangle-exclamation" },
    ],
  },
];

function SectionGroup({ group }) {
  return (
    <section className="zidigo-section-group" aria-labelledby={`group-${group.key}`}>
      <header className="zidigo-section-group__header">
        <h2 id={`group-${group.key}`} className="zidigo-section-group__title">
          {group.label}
        </h2>
      </header>
      <ul className="zidigo-card-grid">
        {group.sections.map((s) => (
          <li key={s.href}>
            <a href={s.href} className="zidigo-card" aria-label={s.title}>
              <span className="zidigo-card__icon">
                <Icon name={s.icon} />
              </span>
              <span className="zidigo-card__title">{s.title}</span>
              <span className="zidigo-card__arrow" aria-hidden="true">
                →
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function Home() {
  const { siteConfig } = useDocusaurusContext();
  const logoLight = useBaseUrl("/img/logo.svg");
  const logoDark = useBaseUrl("/img/logo-dark.svg");

  return (
    <Layout
      title={siteConfig.title}
      description="OAuth 2.1 y OpenID Connect para las aplicaciones de Intuitiva">
      <section className="zidigo-hero">
        <p className="zidigo-hero__eyebrow">Servidor de identidad</p>
        <div className="zidigo-hero__stage">
          <h1 className="zidigo-hero__title">
            <ThemedImage
              className="zidigo-hero__logo"
              alt="Zidigo"
              sources={{
                light: logoLight,
                dark: logoDark,
              }}
            />
          </h1>
        </div>
        <p className="zidigo-hero__subtitle">
          Cómo integrar Báculo, webapps, CRM y servicios máquina con OAuth 2.1
          y OpenID Connect. Cómo funciona hoy, y cómo quedará después de la
          migración desde cirio-oauth.
        </p>
        <hr className="zidigo-hero__rule" />
      </section>

      <main className="zidigo-home">
        {GROUPS.map((g) => (
          <SectionGroup key={g.key} group={g} />
        ))}
      </main>
    </Layout>
  );
}
