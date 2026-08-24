---
title: "Autenticación de la User API"
sidebar_label: "Autenticación"
sidebar_position: 1
---

:::info Estado actual
La implementación (`app/plugins/user-api.ts`) **solo** valida tokens **opacos**: `findOpaqueAccessToken` → `base64url(sha256(token))` (se quita el prefijo `at_`). Un JWT —aunque sea válido contra JWKS y tenga `users:read`— se rechaza con 401.
:::

:::note Después de los ajustes
El SPEC (§17.1) pide JWT vía `client_credentials` verificado in-process o con JWKS. Es el ítem I6 del análisis: hay que aceptar JWT **además** del opaco para que mailer/CRM no dependan de introspección ni de tokens de referencia.
:::

Hasta entonces:

1. El cliente máquina pide `client_credentials` **sin** `resource` (opaco) y con `users:*`.
2. O un grant de usuario con esos scopes y sin resource.
3. `Authorization: Bearer at_…`

401 = token ausente, opaco desconocido o vencido. 403 = token vivo pero sin el scope del verbo.
