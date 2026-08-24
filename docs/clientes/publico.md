---
title: "Cliente público o nativo"
sidebar_label: "Público / nativo"
sidebar_position: 2
---

SPA o app móvil. Sin secret. PKCE es la defensa.

```json
{
  "client_name": "Mobile",
  "redirect_uris": ["com.intuitiva.zauru://callback"],
  "token_endpoint_auth_method": "none",
  "grant_types": ["authorization_code", "refresh_token"]
}
```

En el token request mande `client_id` en el body, nunca Basic.

Hoy no hay app móvil en el repo de Zidigo; el tipo existe en admin para cuando llegue. Una SPA pura sigue siendo un cliente público: asuma que el `code_verifier` se puede extraer del dispositivo y diseñe scopes cortos + refresh con rotación.
