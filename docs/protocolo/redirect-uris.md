---
title: "Redirect URIs"
sidebar_label: "Redirect URIs"
sidebar_position: 10
---

Comparación **exacta de string**. Ni wildcards, ni “casi igual”.

## Reglas

- HTTPS obligatorio, excepto loopback: `localhost`, `127.0.0.1`, `[::1]`.
- Sin fragments (`#`).
- Slash final y mayúsculas **cuentan**: `https://app.zauru.com/callback` ≠ `https://app.zauru.com/callback/`.
- Nativo: custom schemes (`com.intuitiva.zauru://callback`).
- El `redirect_uri` del `POST /token` debe ser el mismo que en el authorize.

El formulario de admin valida estas reglas en lenguaje claro. El provider, además, hace el match exacto: un URI gemelo con slash de más falla en runtime aunque el form lo hubiera dejado pasar.

`post_logout_redirect_uris` sigue la misma idea de allowlist para [end-session](/protocolo/userinfo-introspect-revoke-logout).
