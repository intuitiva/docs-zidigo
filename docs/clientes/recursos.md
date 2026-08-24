---
title: "Resources (RFC 8707)"
sidebar_label: "Resources"
sidebar_position: 4
---

Un *resource* es el identificador de audiencia de una API (`https://api.zidigo.com`). Zidigo los carga al arrancar desde `API_RESOURCES`.

Para recibir un **JWT** el cliente debe:

1. Pedir `resource=<identificador>` en authorize o en client_credentials.
2. Estar **vinculado** a ese resource (`oauthClientResource`).

Si no, access opaco o `invalid_target`. Detalle: [JWT vs opaco](/protocolo/jwt-vs-opaco).

:::info Estado actual
No hay pantalla para crear resources ni para vincularlos a un cliente. El seed de entorno existe; el vínculo se hace por API admin del plugin o SQL. Hasta que un operador lo haga, **todas** las integraciones verán tokens `at_…`.
:::

:::note Después de los ajustes
UI de resources en admin. Cada API (ERP, CRM, GraphQL, User API) con su `aud`. Los RS verifican `aud` estrictamente para que un token del CRM no sirva contra el ERP.
:::
