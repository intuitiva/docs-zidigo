---
title: "Onboarding de un cliente"
sidebar_label: "Onboarding"
sidebar_position: 5
---

Lo que un ingeniero debe recibir al dar de alta un servicio. Reemplaza el stub interno `CLIENT-ONBOARDING.md` (que todavía decía `id.example.com`).

## Paquete

1. Discovery URL del [entorno](/introduccion/entornos).
2. Client ID.
3. Client secret (solo confidencial), con la advertencia de que no se vuelve a mostrar.
4. Scopes concedidos.
5. Redirect URIs registrados.
6. Si aplica: resource identifier para JWT.

## Reglas que debe interiorizar

1. Derive **todos** los endpoints de discovery.
2. PKCE `S256` es obligatorio en authorization code.
3. `offline_access` si necesita refresh.
4. Verifique JWT contra JWKS; confirme EdDSA.
5. Header `Origin` en POST al AS.
6. No use el `code` como Bearer.
7. No hardcodee `https://id.zauru.com` ni paths de cirio-oauth.

Siguiente lectura: [guía rápida](/guia-rapida) y [checklist](/guia-rapida/checklist).
