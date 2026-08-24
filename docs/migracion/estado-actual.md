---
title: "Cómo funciona hoy"
sidebar_label: "Estado actual"
sidebar_position: 1
---

Radiografía de cirio-oauth + Báculo + webapps. Es el sistema de 2015 que Zidigo viene a retirar.

## Tres llaves distintas

1. Un **authorization code** de un solo uso. Báculo sí lo cambia por un token. Las webapps **no**: se quedan el code y lo reutilizan contra `/api/userinfo` como si fuera una llave permanente.
2. Una **`api_key` del ERP que no caduca**. Con eso las webapps piden datos a Báculo. Hay una clave compartida entre ~40 apps.
3. Un **pase de GraphQL** distinto, emitido por el ERP.

Las webapps no hablan OAuth. Cirio-oauth tolera el atajo.

## El login no es dueño de los usuarios

Al aceptar una invitación, cirio-oauth **llama a Báculo** para crear la cuenta y se copia el entero `users.id`. Al revés, si Báculo edita un usuario, intenta copiar el cambio al login. Los errores se tragan en silencio: los dos lados se desfasán y nadie se entera.

El ERP identifica a la persona con el **mismo entero** que el login. Si dejan de coincidir (fusión, migración, UUID), **nadie entra**. Tampoco hay JIT: un usuario nuevo en el login no entra a Báculo hasta que alguien le crea la fila.

## Cerrar sesión no se propaga

| Capa | Duración típica |
| --- | --- |
| Login | ~48 h |
| ERP | ~15 h (o dos semanas con “recuérdame”) |
| Webapps | 24 h, se alargan con uso |

Cerrar Agrocréditos no cierra Recepciones ni el ERP. Quitar acceso a alguien puede tardar **horas o días**.

## Empresas

Pertenencia y ACL viven en Báculo. El login guarda un entero copiado (“empresa activa”) para pintar nombre y logo, no para autorizar.

## Seguridad de época

Secretos en código, tokens predecibles, sin 2FA, sin forma estándar de revocar, implicit y password grant todavía en el inventario de cirio-oauth (ambos prohibidos en OAuth 2.1). Inventario completo: `zidigo/docs/analisis/01-ESTADO-ACTUAL.md`.
