---
title: "Autenticación de personas (contexto OAuth)"
sidebar_label: "Login, 2FA, passkeys"
sidebar_position: 1
---

No es un manual de la UI de cuenta. Solo lo que un RP debe saber cuando el usuario cae en `/login` a mitad de un authorize.

## Hoy

- Contraseña **obligatoria** en toda cuenta (mínimo 12).
- Invitación: se marca `emailVerified` **antes** de guardar el password. Si no, un magic link **borra las credenciales** (trampa de better-auth §4.1).
- `/login` siempre muestra password. `defaultCredentialType` se ignora.
- `/login/2fa` acepta TOTP / backup codes. No hay camino de OTP por correo en esa pantalla, aunque la plantilla existe.
- Passkeys: plugin activo; la UI **no** llama `addPasskey`. No hay login con passkey.
- OTP por correo y magic link, si se usan **durante** un OAuth, redirigen a `/account` y **rompen** el authorize.

## Después

- Passkey como método de login (nunca como única credencial).
- MFA obligatorio para admins del IdP y, por org, para roles financieros.
- Google / Microsoft en la pantalla de Zidigo: **cero cambios** en ERP y webapps.
- Step-up (`acr_values=mfa`) para operaciones sensibles — no implementado.

`PASSKEY_RP_ID` es inmutable. Vea [entornos](/introduccion/entornos).
