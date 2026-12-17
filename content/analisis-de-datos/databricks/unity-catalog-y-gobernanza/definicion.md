---
titulo: Unity Catalog y gobernanza
orden: 10
busqueda:
  - Unity Catalog
  - metastore
  - governance
plantilla: curso
---

## Explicación

Unity Catalog organiza y gobierna el acceso a datos y otros activos. Usa una jerarquía de metastore, catálogo, esquema y objeto.

## Ejemplo [1] · Consultar el contexto actual

```sql
SELECT current_catalog() AS catalogo, current_schema() AS esquema;
```

### Resultado

Una fila con el catálogo seleccionado y `alldoc_lab` tras la preparación.

## Para recordar

El nombre completo de una tabla es catálogo.esquema.tabla.
