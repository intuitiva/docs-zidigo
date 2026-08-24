---
title: "Qué es Zidigo"
sidebar_label: "Qué es Zidigo"
sidebar_position: 0
---

**Zidigo** es el servidor de identidad de Intuitiva: una sola aplicación que autentica personas y emite tokens OAuth 2.1 / OpenID Connect para el resto de sistemas (ERP, CRM, mailer, webapps).

Sustituye a **cirio-oauth** (`id.zauru.com`). Las aplicaciones ya no guardan contraseñas ni inventan un contrato propietario: hablan el estándar.

## Qué cubre esta documentación

Está escrita para **quien integra un cliente** (Báculo, una webapp, un worker, una app nativa). No cubre el despliegue de Zidigo (Kamal, Lightsail, Litestream): eso vive en el repositorio de producto.

| Quiere… | Empiece aquí |
| --- | --- |
| Conectar una app lo antes posible | [Guía rápida](/guia-rapida) |
| Entender cada endpoint y grant | [Protocolo](/protocolo) |
| Registrar el tipo correcto de cliente | [Tipos de cliente](/clientes) |
| Validar un access token en su API | [Verificar tokens](/verificar-tokens) |
| Leer o actualizar usuarios | [API de usuarios](/api-usuarios) |
| Entender empresas / tenants | [Organizaciones](/organizaciones) |
| Ver qué cambia respecto a cirio-oauth | [Migración](/migracion) |

## Qué hace Zidigo

1. **Autentica personas.** Toda cuenta tiene contraseña. Passkeys, OTP por correo y magic link son opcionales. El 2FA es opcional.
2. **Emite tokens estándar** a aplicaciones first-party (y, más adelante, nativas).
3. **Es el sistema de registro de usuarios.** Las demás apps no deberían tener tabla propia de usuarios; cuando necesitan cambiar un perfil, llaman a la [API de usuarios](/api-usuarios).
4. **Administra clientes OAuth**, invitaciones, bloqueos y auditoría.

No hay alta pública. Las cuentas se crean **solo por invitación**.

## Qué no hace

- No autoriza operaciones de negocio (quién aprueba un pago, quién ve inventario). Eso sigue en **Báculo**.
- No ofrece SAML, implicit grant, resource owner password credentials ni registro dinámico de clientes.
- No es un cluster: un solo host, SQLite.

## Estado actual frente al destino

:::info Estado actual
El **protocolo** (authorization code + PKCE, refresh con rotación, client credentials, discovery, JWKS EdDSA, introspección, revocación, logout iniciado por el RP) **ya funciona** y está cubierto por tests HTTP.

Los **consumidores** (Báculo y las ~40 webapps) **aún no están migrados**. Siguen hablando con cirio-oauth. Hasta que corten, el ecosistema de producción sigue siendo el de 2015.
:::

:::note Después de los ajustes
Báculo y las webapps usarán discovery + intercambio real del `code`. Zidigo será dueño de las cuentas. El login social (Google, Entra), el logout coordinado entre apps y la UI de recursos/consentimientos se encienden **en Zidigo**, sin tocar cada cliente.
:::

Siguiente: [conceptos](/introduccion/conceptos) y [entornos](/introduccion/entornos).
