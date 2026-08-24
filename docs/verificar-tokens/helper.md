---
title: "Helper de resource server"
sidebar_label: "Helper"
sidebar_position: 2
---

Copia del paquete `packages/resource-server/verify.ts` del repo Zidigo. Publíquenlo una vez y que cada servicio lo use.

```ts
import { createRemoteJWKSet, jwtVerify, type JWTPayload } from "jose";

const jwks = createRemoteJWKSet(new URL(process.env.AUTH_JWKS_URI!));

export async function verify(
  token: string,
  requiredScopes: string[] = [],
): Promise<JWTPayload> {
  const { payload } = await jwtVerify(token, jwks, {
    issuer: process.env.AUTH_ISSUER!,
    audience: process.env.AUTH_AUDIENCE!,
  });
  const granted = String(payload.scope ?? "").split(" ");
  if (!requiredScopes.every((s) => granted.includes(s))) {
    throw new Error("insufficient_scope");
  }
  return payload;
}
```

`AUTH_JWKS_URI` sale de discovery (`jwks_uri`), no de un YAML copiado a mano.

Esto **solo** sirve para JWT. Un `at_…` opaco fallará la verificación de firma: use introspect o no pida `resource` en clientes que hablen con la User API actual.
