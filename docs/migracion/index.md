---
title: "De cirio-oauth a Zidigo"
sidebar_label: "Panorama"
sidebar_position: 0
---

Hoy “quién eres” no vive en un solo sitio. Tres piezas se lo reparte:

| Sistema | Qué es |
| --- | --- |
| **cirio-oauth** (`id.zauru.com`) | Pantalla de login |
| **Báculo** (`app.zauru.com`) | Donde viven usuarios, empresas y permisos |
| **~40 webapps** | Cada una con su sesión, y un atajo que no es OAuth |

Zidigo reemplaza cirio-oauth como IdP. Báculo deja de ser el registro de cuentas. Las webapps pasan a ser clientes OIDC de verdad.

```mermaid
graph LR
  subgraph hoy [Hoy]
    C[cirio-oauth]
    B[Báculo]
    W[Webapps]
    C -->|"crea usuario"| B
    W -->|"code como Bearer"| C
    W -->|"api_key eterna"| B
  end
```

```mermaid
graph LR
  subgraph despues [Después]
    Z[Zidigo]
    B2[Báculo]
    W2[Webapps]
    B2 -->|"OIDC code+PKCE"| Z
    W2 -->|"OIDC code+PKCE"| Z
    B2 -->|"JWT aud=erp"| B2
    W2 -->|"JWT / sesión propia"| W2
  end
```

- Cómo funciona el sistema **actual**: [estado actual](/migracion/estado-actual)
- Cómo debe quedar: [destino](/migracion/destino)
- Cambios en [Báculo](/migracion/baculo) y en [webapps](/migracion/webapps)
- Cosas que **no** se portan: [anti-patrones](/migracion/no-hacer)

Cirio-oauth se mantiene en pie hasta que cada cliente corte. No hay un lunes en que todo el mundo re-registre la contraseña: se copian hashes y se anota `legacy_user_id` (campo aún no creado en Zidigo).
