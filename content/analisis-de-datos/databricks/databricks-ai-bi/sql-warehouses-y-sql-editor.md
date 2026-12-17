---
titulo: SQL Warehouses y SQL Editor
orden: 20
busqueda:
  - warehouse
  - SQL editor
  - query history
  - parameters
plantilla: curso
---

## Explicación

Un warehouse ejecuta SQL con recursos dedicados a análisis. SQL Editor permite escribir, guardar y visualizar consultas.

## Ejemplo [1] · Guardar una consulta parametrizada

```sql
SELECT COUNT(*) AS n FROM orders WHERE status = :estado;
```

### Resultado

Con estado=completed, n=6; con cancelled, n=2.

## Para recordar

Selecciona el warehouse antes de ejecutar.

## Nota

Configura el parámetro de texto en el editor compatible.
