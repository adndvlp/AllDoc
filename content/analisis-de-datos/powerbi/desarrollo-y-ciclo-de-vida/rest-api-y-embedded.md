---
titulo: REST API y Embedded
orden: 50
busqueda:
  - power bi rest api
  - embedded
  - automation
plantilla: curso
---

## Explicación

Las API permiten automatizar operaciones autorizadas; Embedded integra informes en aplicaciones mediante autenticación y permisos apropiados.

## Ejemplo [1] · Consultar workspaces autorizados

1. En entorno de desarrollo autorizado obtiene token de Microsoft Entra con permisos necesarios.
2. Realiza GET `https://api.powerbi.com/v1.0/myorg/groups` con Authorization Bearer del token.
3. No publiques el token.

### Resultado

JSON con `value` que lista workspaces accesibles o error de autorización si faltan permisos.

## Para recordar

Token, identidad y permisos deben corresponder al escenario.

## Nota

Embedded requiere diseño de identidad, capacidad y licencias según escenario; no uses Publish to web para reemplazar autenticación.
