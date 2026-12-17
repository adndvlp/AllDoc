---
titulo: Auth Managers y RBAC
orden: 20
busqueda:
  - Auth Managers y RBAC
  - Seguridad
  - Validar permisos de una cuenta operativa
plantilla: curso
---

## Explicación

El auth manager define autenticación y autorización; RBAC organiza permisos mediante roles cuando el backend lo soporta.

## Ejemplo [1] · Validar permisos de una cuenta operativa

1. Crea una identidad que pueda disparar un DAG de pruebas, pero no administrar usuarios.
2. Prueba ambas acciones en UI o API.

Requiere un auth manager que permita permisos de ese alcance.

### Resultado

Trigger permitido; administración denegada.

## Para recordar

No uses el auth manager de desarrollo como política de seguridad de producción.
