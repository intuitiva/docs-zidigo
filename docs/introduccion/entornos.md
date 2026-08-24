---
title: "Entornos"
sidebar_label: "Entornos"
sidebar_position: 2
---

Hay dos issuers públicos. Configure el cliente contra **uno** de ellos; no mezcle client_id, secretos ni redirect URIs entre entornos.

| | Staging | Producción |
| --- | --- | --- |
| Issuer | `https://staging.onamio.com` | `https://zidigo.com` |
| Discovery | `https://staging.onamio.com/.well-known/openid-configuration` | `https://zidigo.com/.well-known/openid-configuration` |
| Login | `https://staging.onamio.com/login` | `https://zidigo.com/login` |

Desarrollo local (el proceso de Zidigo en su máquina): issuer `http://localhost` (o el `APP_BASE_URL` de `.env`). Los redirect URIs de loopback están permitidos.

## Cómo leer discovery

```bash
curl -sS https://zidigo.com/.well-known/openid-configuration | jq .
```

Campos que el cliente debe copiar de ahí, no de esta guía:

- `authorization_endpoint`
- `token_endpoint`
- `userinfo_endpoint`
- `jwks_uri`
- `introspection_endpoint`
- `revocation_endpoint`
- `end_session_endpoint`
- `id_token_signing_alg_values_supported` (hoy: `["EdDSA"]`)

La ruta de authorize/token en el código es `/api/auth/oauth2/...`. Discovery las anuncia completas. **No** use `/api/auth/.well-known/openid-configuration`: con el issuer en el origen, esa URL es 404.

## Recursos y scopes de entorno

Las APIs protegidas se registran como *resources* RFC 8707 (identificadores de audiencia). En producción el seed es:

- `https://api.zidigo.com`
- `https://api.crm.zidigo.com`

Scopes extra (además de `openid`, `profile`, `email`, `offline_access`):

`erp:read`, `erp:write`, `crm:read`, `crm:write`, `users:read`, `users:write`, `users:admin`

El allowlist **por cliente** es un subconjunto. Pedir un scope no concedido no lo inventa.

:::note Después de los ajustes
Cuando Báculo y GraphQL corten, las audiencias concretas (`aud`) se fijan por servicio. El TTL del access token puede bajar de 1 hora a minutos; el refresh token cubre la sesión larga.
:::

## Passkeys y dominio

El `PASSKEY_RP_ID` queda grabado en cada passkey. Cambiar el dominio de producción **invalida** todas las passkeys. Staging usa `staging.onamio.com`; producción, `zidigo.com`. No registre passkeys de usuarios reales contra un host que vaya a abandonar.
