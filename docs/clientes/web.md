---
title: "Cliente web confidencial"
sidebar_label: "Web"
sidebar_position: 1
---

El ERP (Báculo) y cualquier app con backend propio.

```json
{
  "client_name": "ERP",
  "redirect_uris": ["https://app.zauru.com/auth/callback"],
  "post_logout_redirect_uris": ["https://app.zauru.com/"],
  "token_endpoint_auth_method": "client_secret_basic",
  "grant_types": ["authorization_code", "refresh_token"],
  "scope": "openid profile email offline_access erp:read erp:write",
  "skip_consent": true,
  "enable_end_session": true
}
```

Flujo: [authorization code](/protocolo/authorization-code) + [PKCE](/protocolo/pkce). El secret viaja solo servidor a servidor (`Authorization: Basic`).

`skip_consent` evita la pantalla de permisos en first-party. Sigue habiendo login y, si aplica, [picker de organización](/organizaciones).

El access token **no** debe acabar en JavaScript del ERP. Cookie de sesión de Báculo + tokens en el servidor.
