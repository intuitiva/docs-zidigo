---
title: "Tipos de cliente"
sidebar_label: "Resumen"
sidebar_position: 0
---

Un administrador registra cada aplicación en `/admin/clients`. Hay **tres formas**. El tipo (confidencial vs público) **no se cambia** después; hay que crear otro cliente.

| Tipo en admin | Auth al token | Grants | Secret |
| --- | --- | --- | --- |
| **web** | `client_secret_basic` | `authorization_code` + `refresh_token` | `cs_…`, una vez |
| **público / nativo** | `none` | los mismos | no hay |
| **máquina** | `client_secret_basic` | solo `client_credentials` | `cs_…`, una vez |

El formulario no ofrece `client_secret_post`; el SPEC lo lista como válido a nivel de protocolo. Integre con **Basic**.

- [Web confidencial](/clientes/web)
- [Público y nativo](/clientes/publico)
- [Máquina](/clientes/maquina)
- [Resources RFC 8707](/clientes/recursos)
- [Onboarding](/clientes/onboarding)

## Campos que el operador define

| Campo | Notas |
| --- | --- |
| `client_id` | Público |
| `client_secret` | Hasheado. Rotar invalida el anterior al instante |
| `client_name`, `uri`, `icon` | Pantalla de consentimiento |
| `redirect_uris` | [Reglas](/protocolo/redirect-uris) |
| `post_logout_redirect_uris` | Logout RP |
| `scopes` | Subconjunto del [catálogo](/protocolo/scopes) |
| `skip_consent` | Solo first-party; campo de servidor |
| `enable_end_session` | Permite end-session |
| `disabled` | Kill switch sin borrar auditoría |

No hay dynamic client registration.
