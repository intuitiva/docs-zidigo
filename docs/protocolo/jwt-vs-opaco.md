---
title: "JWT frente a opaco"
sidebar_label: "JWT vs opaco"
sidebar_position: 6
---

Zidigo emite **los dos**. La palanca es el parámetro `resource` (RFC 8707) y el vínculo cliente ↔ resource.

| Petición | Access token | Cómo validarlo |
| --- | --- | --- |
| Sin `resource` | Opaco, prefijo `at_`, hash SHA-256 en SQLite | Introspección, o lookup in-process en Zidigo |
| `resource=` registrado **y** vinculado al cliente | JWT, `aud` = ese identificador | JWKS, offline |
| `resource=` no vinculado o desconocido | Error `invalid_target` | No hay token |

`enforcePerClientResources` está en true (default del plugin). Los resources se **siembran** desde `API_RESOURCES`. Vincular un cliente a un resource no tiene pantalla de admin todavía.

:::info Estado actual
No hay UI para enlazar cliente ↔ resource. Hasta que exista, un operador lo hace por SQL / endpoints admin del plugin / tests. Sin ese vínculo **no salen JWT**.
:::

:::note Después de los ajustes
Pantalla de admin para resources y vínculos. Las APIs de Báculo/GraphQL deben exigir JWT con `aud` propia. TTL corto (minutos) + refresh.
:::

## Cuándo usar cada uno

- **JWT:** cualquier API fuera del proceso de Zidigo (ERP, CRM, GraphQL). Cero round-trip por request.
- **Opaco:** llamadas a la [API de usuarios](/api-usuarios) *hoy*; o cuando la revocación inmediata importa más que la latencia y el RS puede introspectar.

Prefijos: access opaco `at_`, refresh `rt_`, secretos de cliente `cs_`. Los valores se guardan **hasheados**.

## Algoritmo

Discovery anuncia `["EdDSA"]`. JWKS publica una clave `OKP` Ed25519. Las librerías Ruby/`omniauth_openid_connect` hay que validarlas **antes** del cutover de Báculo. No pinnee `algorithms` en el verificador si puede evitarlo: un cambio de alg no debería exigir un PR en cada servicio.

Helper de referencia: [verificar tokens](/verificar-tokens).
