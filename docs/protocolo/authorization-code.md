---
title: "Authorization code"
sidebar_label: "Authorization code"
sidebar_position: 2
---

Único grant interactivo. Siempre con [PKCE S256](/protocolo/pkce).

## 1. Redirect al authorize

Parámetros de query:

| Parámetro | Obligatorio | Notas |
| --- | --- | --- |
| `response_type` | sí | Solo `code` |
| `client_id` | sí | |
| `redirect_uri` | sí | Match exacto con el registrado |
| `scope` | sí | Espacio-separados; ⊆ allowlist del cliente |
| `state` | muy recomendado | Anti-CSRF; Zidigo lo devuelve intacto (incluso con `/`, `+`, espacios, `%`) |
| `code_challenge` | sí | `BASE64URL(SHA-256(verifier))` |
| `code_challenge_method` | sí | `S256` |
| `resource` | para JWT | Identificador RFC 8707 vinculado al cliente |
| `prompt` | no | Según OIDC; no dependa de valores no probados |

Ejemplo (producción):

```http
GET /api/auth/oauth2/authorize?response_type=code
  &client_id=erp-web
  &redirect_uri=https://app.zauru.com/auth/callback
  &scope=openid%20profile%20email%20offline_access%20erp:read
  &state=n9f3k2
  &code_challenge=E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM
  &code_challenge_method=S256
  &resource=https://api.zidigo.com
Host: zidigo.com
```

## 2. Lo que ve el usuario

1. Sin sesión → `/login`.
2. Con membresías y sin organización activa válida → `/select-organization?<query firmada>`.
3. Si el cliente no tiene `skip_consent` → `/consent?<query firmada>`.
4. 302 a `redirect_uri?code=…&state=…`.

Usuarios **sin** ninguna organización se saltan el picker y el token no lleva `org_id`. Detalle en [organizaciones](/organizaciones).

First-party (ERP) suele ir con `skip_consent: true`: el admin lo marca al crear el cliente.

## 3. Intercambio del code

En el backend del cliente, no en el browser:

```http
POST /api/auth/oauth2/token HTTP/1.1
Host: zidigo.com
Origin: https://zidigo.com
Authorization: Basic BASE64(erp-web:cs_…)
Content-Type: application/x-www-form-urlencoded

grant_type=authorization_code
&code=THE_CODE
&redirect_uri=https://app.zauru.com/auth/callback
&code_verifier=dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk
```

Cliente público: sin `Authorization`, con `client_id` en el body.

El `code` es de **un solo uso**. TTL 10 minutos. El `redirect_uri` del token debe ser **el mismo** string que en el authorize.

## 4. Respuesta

```json
{
  "access_token": "eyJ…",
  "token_type": "Bearer",
  "expires_in": 3600,
  "refresh_token": "rt_…",
  "id_token": "eyJ…",
  "scope": "openid profile email offline_access erp:read"
}
```

Sin `resource` (o sin vínculo cliente↔resource) `access_token` es opaco con prefijo `at_`. Con resource vinculado es un JWT cuya `aud` es ese identificador. Un resource no vinculado responde `invalid_target`.
