---
titulo: Auditoría, query history y lineage
orden: 30
busqueda:
  - system.access.audit
  - system.query.history
  - table_lineage
plantilla: curso
---

## Explicación

Las tablas de auditoría, historial de consultas y linaje permiten investigar acciones, consultas y dependencias registradas.

## Ejemplo [1] · Inspeccionar metadatos de auditoría

```sql
DESCRIBE system.access.audit;
```

### Resultado

Columnas y tipos disponibles; requiere privilegios de lectura sobre el esquema y la tabla.

## Para recordar

No concedas acceso de auditoría a quien no lo necesite.
