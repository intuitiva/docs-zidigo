---
title: "UserInfo, introspección, revocación y logout"
sidebar_label: "UserInfo, revoke, logout"
sidebar_position: 9
---

## UserInfo

```http
GET /api/auth/oauth2/userinfo
Authorization: Bearer ACCESS_TOKEN
```

OIDC Core. Claims: ver [claims](/protocolo/claims). Use esto para perfil, no como ACL de negocio.

## Introspección (RFC 7662)

```http
POST /api/auth/oauth2/introspect
Origin: https://zidigo.com
Authorization: Basic BASE64(client_id:cs_…)
Content-Type: application/x-www-form-urlencoded

token=ACCESS_OR_REFRESH
```

`{ "active": true, … }` o `{ "active": false }`. Es la forma de saber si un opaco (o un JWT recién revocado) sigue vivo.

Tras revocar el refresh, el access del mismo grant pasa a `active: false`. Tras `POST /api/auth/sign-out` en la sesión que lo emitió, también.

## Revocación (RFC 7009)

```http
POST /api/auth/oauth2/revoke
Origin: https://zidigo.com
Authorization: Basic BASE64(client_id:cs_…)
Content-Type: application/x-www-form-urlencoded

token=rt_…
&token_type_hint=refresh_token
```

Revocar el refresh invalida la familia. Prefiera deshabilitar un cliente a borrarlo, para no huérfanos en auditoría.

:::info Estado actual
`/account/apps` lista consentimientos pero **no** ofrece revocarlos en UI. El plugin tiene `deleteOAuthConsent`; falta el botón.
:::

## Logout iniciado por el RP

El cliente necesita `enable_end_session` y `post_logout_redirect_uris` registrados.

```http
GET /api/auth/oauth2/end-session
  ?id_token_hint=ID_TOKEN
  &post_logout_redirect_uri=https://app.zauru.com/goodbye
  &state=bye
```

Zidigo termina la sesión y redirige al URI registrado (el `state` se puede devolver). Front-channel / back-channel logout **no** están implementados: cerrar Recepciones no avisa a las otras 39 webapps todavía.

:::note Después de los ajustes
Logout coordinado (idealmente back-channel) para ~40 apps. Mientras tanto, access tokens cortos + refresh: al no poder renovar, el acceso muere en minutos.
:::
