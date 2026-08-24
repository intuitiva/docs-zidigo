---
title: "Conceptos"
sidebar_label: "Conceptos"
sidebar_position: 1
---

Vocabulario mínimo para leer el resto de la guía. Los nombres coinciden con OAuth 2.1 y OpenID Connect; Zidigo no los renombra.

## Piezas

| Pieza | En este ecosistema | Rol |
| --- | --- | --- |
| **Authorization server (AS) / IdP** | Zidigo | Autentica a la persona y emite tokens |
| **Client / relying party (RP)** | Báculo, webapp, app nativa | Pide autorización en nombre del usuario |
| **Resource server (RS)** | API del ERP, API de Zidigo, CRM | Acepta un Bearer y sirve datos |
| **Resource owner** | La persona | Quien inicia sesión y consiente (si aplica) |

El navegador **nunca** debería guardar el access token de una app confidencial. Recibe una cookie de sesión **de esa app**. El intercambio `code` → tokens ocurre en el servidor del cliente.

## Grants que existen

Zidigo implementa OAuth **2.1**: solo lo que sigue siendo seguro.

| Grant | Para quién | Notas |
| --- | --- | --- |
| `authorization_code` | Apps con usuario (web, nativa, SPA) | PKCE S256 **obligatorio**, también en clientes confidenciales |
| `refresh_token` | Los mismos, si pidieron `offline_access` | Rota en cada uso; reutilizar el viejo mata la familia |
| `client_credentials` | Workers / mailer / jobs | No hay usuario; identidad = `client_id` / `azp` |

No existen (y no se van a añadir): implicit (`response_type=token`), resource owner password, device code, CIBA, DPoP, mTLS, dynamic client registration.

## Tokens

| Token | Qué prueba | Forma |
| --- | --- | --- |
| **Authorization code** | Que el usuario autorizó a *este* cliente | Un solo uso, 10 minutos |
| **Access token** | Que el cliente puede llamar a una API | Opaco (`at_…`) o JWT, 1 hora hoy |
| **Refresh token** | Que puede pedir un access token nuevo | `rt_…`, 30 días, rotación |
| **ID token** | Quién es la persona (OIDC) | JWT, 1 hora; **sin** `org_id` |
| **Sesión de Zidigo** | Cookie en `zidigo.com` | Permite SSO silencioso; las apps **no** la leen |

La diferencia entre access token **opaco** y **JWT** está en [JWT frente a opaco](/protocolo/jwt-vs-opaco).

## Discovery

No hardcodee `/authorize`, `/token` ni JWKS. Pregunte al documento de descubrimiento del [issuer](/introduccion/entornos):

```
GET {issuer}/.well-known/openid-configuration
```

Si `AUTH_ISSUER` no es exactamente el origen público, ese documento **no** responde en la raíz (404 con cuerpo vacío). En Zidigo issuer y `APP_BASE_URL` son el mismo valor.

## Organización (tenant)

Una cuenta de persona es **global**. Las empresas son `organization` + `member`. Durante el authorize, si el usuario pertenece a alguna, Zidigo pide que elija. El access token lleva `org_id` y `org_role`. Cambiar de empresa implica **un authorize nuevo**. Detalle en [Organizaciones](/organizaciones).
