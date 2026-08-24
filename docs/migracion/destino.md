---
title: "Cómo debe quedar"
sidebar_label: "Destino"
sidebar_position: 2
---

Un solo lugar autentica (Zidigo). Las apps solo preguntan: ¿este pase es válido y es para esta empresa?

## Día a día

| Situación | Hoy | Después |
| --- | --- | --- |
| Entrar al ERP | Redirect al login; busca usuario por el mismo entero; si no hay fila, falla | Redirect a Zidigo; si existe en Zidigo y no en Báculo, JIT |
| Entrar a una webapp | Se queda el `code` y la `api_key` eterna | El servidor intercambia el code; el browser solo ve cookie |
| Cambiar de empresa | Entero copiado; el ERP se entera por una llamada que puede fallar en silencio | Authorize nuevo; `org_id` en el token |
| Invitar | Invitación en el login; el alta real la hace el ERP | Invitación en Zidigo; al activar ya entra a las apps |
| Cerrar sesión | Cookie de esa app; el resto sigue | RP-initiated logout; a medio plazo, back-channel |
| Quitar acceso | Hasta 15–24 h | Access de minutos; sin refresh, se acaba |
| Google / 2FA | No existe; habría que tocar cada app | Se enciende en Zidigo |

## Qué no se mueve

Permisos finos del ERP. El token lleva identidad + org, no el árbol de ACL.

## Migración de cuentas

Copiar usuarios **incluyendo el hash** de contraseña (scrypt de Zidigo vs el hash viejo: el plan de producto es preservar el hash legacy o re-hashear en el import — eso es trabajo de Zidigo, no del RP). Nadie elige clave nueva. Cada cuenta vieja: `legacy_user_id`. Báculo guarda con el tiempo `zidigo_sub`.

:::info Estado actual
`legacy_user_id` **no existe** todavía en el schema. El import de hashes no está implementado. Dual-run (`api_key` + JWT) es proyecto de **Báculo + SDK**, no un flag de Zidigo.
:::

Por fases y por aplicación. Mientras cirio-oauth viva, se puede volver atrás cambiando el issuer del cliente.
