---
titulo: Databricks SQL
orden: 10
busqueda:
  - Databricks SQL
  - Spark SQL
  - ANSI SQL
plantilla: curso
---

## Explicación

Databricks SQL usa el dialecto SQL de Spark con extensiones de Databricks y Delta. Permite consultar tablas del lakehouse desde un SQL Warehouse o compute compatible.

## Ejemplo [1] · Ver pedidos y montos

```sql
SELECT order_id, amount FROM orders ORDER BY order_id LIMIT 2;
```

### Resultado

(101, 100.00), (102, 200.00).

## Para recordar

La sintaxis general se parece a SQL; verifica las extensiones y versiones.
