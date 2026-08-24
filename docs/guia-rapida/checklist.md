---
title: "Lista de comprobación"
sidebar_label: "Checklist"
sidebar_position: 1
---

Use esta lista al onboardear un cliente nuevo.

## Cliente

- [ ] Tipo correcto: [web confidencial, público/nativo, o máquina](/clientes)
- [ ] Redirect URIs con match **exacto** (slash final y mayúsculas cuentan)
- [ ] HTTPS, salvo loopback (`localhost`, `127.0.0.1`, `[::1]`)
- [ ] Apps nativas: custom scheme (`com.example.app://callback`)
- [ ] `post_logout_redirect_uris` si van a usar RP-initiated logout
- [ ] Secret `cs_…` guardado en el secreto del deploy, no en git
- [ ] First-party: `skip_consent` lo pone un admin, no el cliente

## Authorize

- [ ] `response_type=code` (único permitido)
- [ ] PKCE `S256` siempre
- [ ] `state` aleatorio, verificado en el callback
- [ ] `scope` ⊆ allowlist del cliente
- [ ] `offline_access` si necesitan refresh
- [ ] `resource=` si necesitan JWT (`aud`)
- [ ] No reutilizar un `code` (un solo uso, 10 min)

## Token

- [ ] Confidencial: `Authorization: Basic` (`client_secret_basic`)
- [ ] Público: `client_id` en el body, **sin** secret
- [ ] Header `Origin` en POST
- [ ] `redirect_uri` idéntico al del authorize
- [ ] `code_verifier` del par PKCE

## Tokens en la API

- [ ] Librería JOSE soporta **EdDSA / Ed25519**
- [ ] `iss` = issuer del entorno
- [ ] `aud` = identificador del resource (JWT)
- [ ] No pinnear `algorithms` salvo que tengan un motivo
- [ ] No tratar el `code` como Bearer (anti-patrón de las webapps actuales)

## Sesión de la app

- [ ] Cookie de sesión propia; el access token no viaja al browser en apps confidenciales
- [ ] Access token ~1 h (hoy); renovar con refresh
- [ ] Logout llama a `end_session_endpoint` cuando el cliente lo tiene habilitado

## Cuentas

- [ ] No implementar registro local
- [ ] Altas = invitación en Zidigo
- [ ] Permisos finos del ERP siguen en Báculo; el token solo trae `org_id` / `org_role`
