---
title: "Cliente máquina"
sidebar_label: "Máquina"
sidebar_position: 3
---

Workers, mailer, cron. Sin usuario.

```json
{
  "client_name": "Mailer worker",
  "token_endpoint_auth_method": "client_secret_basic",
  "grant_types": ["client_credentials"],
  "scope": "users:read users:write"
}
```

Sin `redirect_uris`. Vea [client credentials](/protocolo/client-credentials).

Rote el secret desde admin cuando un deploy lo filtre: el anterior deja de funcionar al momento. No comparta un secret entre staging y producción.
