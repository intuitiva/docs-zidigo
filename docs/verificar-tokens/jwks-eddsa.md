---
title: "JWKS y EdDSA"
sidebar_label: "JWKS y EdDSA"
sidebar_position: 1
---

`GET /api/auth/jwks` publica la clave pública. Tipo `OKP`, curva Ed25519, `alg` **EdDSA**. Cachee el JWKS (el helper de `jose` `createRemoteJWKSet` ya lo hace).

Compruebe **antes** del cutover de Báculo que la pila Ruby/Java/omniauth verifica EdDSA. El default moderno no es RS256.

No fije `algorithms: ["EdDSA"]` en cada servicio salvo que política de seguridad lo exija: el SPEC pide poder cambiar el alg sin tocar todos los RS. Hoy discovery solo anuncia EdDSA, así que un token RS256 sería rechazado de todos modos.

Validaciones mínimas:

1. Firma
2. `iss` = issuer del entorno
3. `aud` incluye el resource de **esta** API
4. `exp`
5. `scope` contiene lo que el endpoint exige

`org_id` es contexto de tenant, no un permiso de factura. El ERP sigue consultando su ACL.
