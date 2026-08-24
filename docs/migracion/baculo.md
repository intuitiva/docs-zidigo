---
title: "Báculo"
sidebar_label: "Báculo"
sidebar_position: 3
---

Cliente web confidencial. OmniAuth / `omniauth_openid_connect` hoy apuntan a cirio-oauth.

## Qué tiene que cambiar

1. Issuer = discovery de Zidigo. PKCE S256. Intercambio real del code.
2. Dejar de usar `uid` entero = `users.id`. Guardar `zidigo_sub`. JIT-provision si el `sub` no tiene fila.
3. Verificar JWT **EdDSA** (no asumir RS256).
4. Dual-run: aceptar JWT y `api_key` hasta que las webapps corten.
5. Fine-grained ACL se queda. Leer `org_id` del token como empresa activa; no copiar un entero al login.
6. Logout: `end_session_endpoint` + `id_token_hint`.
7. Secretos nuevos (`cs_…`); los de cirio-oauth están en plaintext / comprometidos por diseño.

Zidigo no emula el contrato `/api/userinfo` propietario. Si Báculo aún lo consume, hay que pasar a UserInfo OIDC + JWT.
