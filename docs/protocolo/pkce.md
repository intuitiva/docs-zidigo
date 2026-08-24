---
title: "PKCE"
sidebar_label: "PKCE"
sidebar_position: 3
---

Proof Key for Code Exchange (RFC 7636) **es obligatorio** en authorization code, también para clientes confidenciales. OAuth 2.1 ya no trata PKCE como “solo para móviles”.

## Cómo construirlo

```text
code_verifier  = random url-safe, 43–128 caracteres
code_challenge = BASE64URL( SHA-256( ascii(code_verifier) ) )
code_challenge_method = S256
```

El `verifier` **nunca** sale del servidor (o del almacén nativo) del cliente. Viaja solo en el `POST /token`.

Node:

```js
import { createHash, randomBytes } from "node:crypto";

const verifier = randomBytes(48).toString("base64url");
const challenge = createHash("sha256").update(verifier).digest("base64url");
```

## Por qué importa aquí

El ecosistema actual de webapps **reutiliza el authorization code como si fuera una API key**. PKCE no arregla ese anti-patrón por sí solo: el cliente **debe intercambiar** el code. Un code interceptado sin el verifier no obtiene tokens.

`requirePKCE` está en `true`. Clientes públicos y cualquier petición con `offline_access` lo exigen sí o sí a nivel de librería.

No implemente `plain`. Solo `S256`.
