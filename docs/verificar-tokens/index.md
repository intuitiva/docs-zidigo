---
title: "Verificar access tokens"
sidebar_label: "Resumen"
sidebar_position: 0
---

Un resource server **nunca** confía en el token porque “lo mandó el frontend”. Verifica firma (JWT) o pregunta a Zidigo (opaco).

```mermaid
flowchart TD
  tok["Bearer recibido"]
  tok --> jwt{"¿Es JWT?"}
  jwt -->|"sí"| jwks["jwtVerify iss + aud + scopes"]
  jwt -->|"no, at_…"| intro["POST introspect o lookup Zidigo"]
  jwks --> ok["Payload: sub, org_id, scope"]
  intro --> ok
```

- JWT: [JWKS y EdDSA](/verificar-tokens/jwks-eddsa)
- Código listo: [helper `verify`](/verificar-tokens/helper)
- Opacos: [introspección](/protocolo/userinfo-introspect-revoke-logout) o la User API in-process

Variables de entorno del RS (salen de discovery, no se inventan):

```bash
AUTH_ISSUER=https://zidigo.com
AUTH_JWKS_URI=https://zidigo.com/api/auth/jwks
AUTH_AUDIENCE=https://api.zidigo.com
```
