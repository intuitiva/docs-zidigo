---
title: "Organizaciones"
sidebar_label: "Modelo"
sidebar_position: 0
---

Una persona, una contraseña, muchas empresas. El plugin `organization` de better-auth modela lo que en Báculo era el entero `selected_entity`.

- **Usuario** global (`sub` estable).
- **Organization** + **member** (`owner` / `admin` / `member`).
- `allowUserToCreateOrganization: false` — nadie se crea una empresa desde la UI de Zidigo.
- Las invitaciones de **cuenta** viven en `userInvitation`, no en la tabla `invitation` del plugin (el plugin se quedó el nombre).

:::info Estado actual
No hay `/admin/organizations`. Las orgs se crean por SQL / adapter / tests. La sincronización con entidades de Báculo está anotada en código como “upcoming Báculo sync”.
:::

:::note Después de los ajustes
UI de orgs + sync con Báculo. Un catálogo de roles Zauru puede llegar al token más adelante; los permisos finos **siguen en el ERP**.
:::

En una frase: **Zidigo dice quién eres y a qué organización perteneces; Báculo dice qué puedes hacer dentro.**
