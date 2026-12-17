---
titulo: GRANT, REVOKE y ownership
orden: 60
busqueda:
  - GRANT
  - REVOKE
  - SELECT
  - ownership
  - USE CATALOG
plantilla: curso
---

## Explicación

Los privilegios controlan operaciones sobre objetos. El propietario puede administrar el objeto y delegar acceso según las reglas de Unity Catalog.

## Ejemplo [1] · Revisar los permisos de pedidos

```sql
SHOW GRANTS ON TABLE orders;
```

### Resultado

Se muestran los privilegios visibles para tu identidad.

## Para recordar

Tener SELECT no reemplaza los privilegios de uso de catálogo y esquema.

## Nota

Para conceder SELECT a `analysts` se requiere un grupo existente, autoridad sobre el objeto y los permisos USE correspondientes.
