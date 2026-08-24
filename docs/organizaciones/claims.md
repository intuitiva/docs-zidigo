---
title: "Selección y claims de tenant"
sidebar_label: "Picker y claims"
sidebar_position: 1
---

Durante `authorization_code`, si el usuario tiene membresías y no hay `activeOrganizationId` válido, Zidigo redirige a `/select-organization`. La página llama `set-active` y `POST /oauth2/continue` con el `oauth_query` firmado **sin re-encodear**.

La org activa se vuelve `consentReferenceId`. El mapper de claims (`claims.server.ts`) pone en el **access token**:

- `org_id`
- `org_role`

UserInfo copia esos dos si el Bearer es un JWT que los trae. El **ID token no**.

```mermaid
flowchart TD
  auth["GET authorize"]
  auth --> sess{"¿Sesión?"}
  sess -->|no| login["/login"]
  sess -->|sí| mem{"¿Membresías?"}
  mem -->|ninguna| tokens["Code sin org claims"]
  mem -->|sí, org activa válida| cons["Consent o skip"]
  mem -->|sí, sin org activa| pick["/select-organization"]
  pick --> cons
  cons --> tokens
```

## Usuarios sin empresa

Se saltan el picker. El JWT no tiene `org_id`. APIs que exigen tenant deben responder 403, no asumir un default.

## Cambiar de empresa

No hay “switch” mágico sobre un token vivo. La app inicia un **authorize nuevo** (idealmente SSO silencioso si la cookie de Zidigo sigue viva). Tokens anteriores siguen válidos hasta `exp` / revocación: diseñe TTL cortos o introspecte si el cambio de empresa debe ser inmediato.

## Qué no viaja

Facturar, inventario, planilla, montos de aprobación. Si el ERP los mete en el JWT, cada cambio de permiso obliga a reemitir. Por eso se quedan en Báculo.
