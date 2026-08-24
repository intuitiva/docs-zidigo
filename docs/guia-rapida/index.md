---
title: "Guía rápida de integración"
sidebar_label: "Primeros pasos"
sidebar_position: 0
---

Pasos para que un servicio first-party hable con Zidigo. Los valores de issuer están en [entornos](/introduccion/entornos).

## 1. Pida un cliente

Un administrador lo crea en `/admin/clients`. Usted recibe:

- **Issuer** (staging o producción)
- **Client ID**
- **Client secret** si es confidencial — prefijo `cs_`, **una sola vez**
- **Scopes** concedidos
- Confirmación de **redirect URIs** y, si aplica, `post_logout_redirect_uris`

No hay registro dinámico (`RFC 7591` está apagado).

## 2. Lea discovery. No hardcodee rutas

```bash
curl -sS https://zidigo.com/.well-known/openid-configuration
```

Guarde `authorization_endpoint`, `token_endpoint`, `jwks_uri`, `userinfo_endpoint`, `end_session_endpoint`.

## 3. Authorization code + PKCE

1. Genere `code_verifier` (43–128 caracteres) y `code_challenge = BASE64URL(SHA-256(verifier))`.
2. Redirija al usuario a `authorization_endpoint` con:

```http
GET /api/auth/oauth2/authorize
  ?response_type=code
  &client_id=YOUR_CLIENT_ID
  &redirect_uri=https://erp.example.com/auth/callback
  &scope=openid%20profile%20email%20offline_access
  &state=RANDOM
  &code_challenge=CHALLENGE
  &code_challenge_method=S256
  &resource=https://api.zidigo.com
```

`resource` es opcional pero **necesario** si quiere un JWT con `aud`. Sin él el access token es opaco (`at_…`).

3. Tras login (y, si aplica, [elección de organización](/organizaciones) y consentimiento), Zidigo redirige a:

```
https://erp.example.com/auth/callback?code=…&state=…
```

4. En el **servidor** del cliente, intercambie el code:

```http
POST /api/auth/oauth2/token
Origin: https://zidigo.com
Authorization: Basic BASE64(client_id:cs_…)
Content-Type: application/x-www-form-urlencoded

grant_type=authorization_code
&code=…
&redirect_uri=https://erp.example.com/auth/callback
&code_verifier=…
```

Respuesta típica:

```json
{
  "access_token": "…",
  "token_type": "Bearer",
  "expires_in": 3600,
  "refresh_token": "rt_…",
  "id_token": "eyJ…"
}
```

`refresh_token` solo llega si el scope incluye `offline_access`.

:::warning Origin obligatorio
Los POST a `/api/auth/*` exigen header `Origin` (protección CSRF de better-auth). Un `curl` sin `Origin` falla con `MISSING_OR_NULL_ORIGIN`. En tests y jobs, envíelo.
:::

## 4. Use el access token

```http
Authorization: Bearer <access_token>
```

- JWT: verifique firma contra `jwks_uri`, `iss`, `aud`, `exp`, `scope`. Ver [verificar tokens](/verificar-tokens).
- Opaco: [introspección](/protocolo/userinfo-introspect-revoke-logout) o, solo para la API de usuarios de Zidigo, lookup interno.

## 5. Renueve y cierre

- Refresh: `grant_type=refresh_token` + el token actual. **Descarte** el refresh anterior; reutilizarlo revoca toda la familia.
- Logout del RP: `end_session_endpoint` con `id_token_hint` y un `post_logout_redirect_uri` registrado. El cliente debe tener end-session habilitado.

Checklist más largo: [lista de comprobación](/guia-rapida/checklist).
