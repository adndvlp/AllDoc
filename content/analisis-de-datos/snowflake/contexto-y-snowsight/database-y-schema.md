---
titulo: Database y Schema
orden: 20
busqueda:
  - Database y Schema
  - consultar sin depender del esquema activo
plantilla: curso
---

## Explicación

Una base contiene esquemas; un esquema contiene objetos como tablas y vistas.

## Ejemplo [1] · Consultar sin depender del esquema activo

```sql
SELECT COUNT(*) FROM ALLDOC_LAB.PRACTICE.ORDERS;
```

### Resultado

8\.

## Para recordar

El nombre completo es database.schema.objeto.
