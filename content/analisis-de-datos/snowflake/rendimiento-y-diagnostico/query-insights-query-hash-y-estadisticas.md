---
titulo: Query Insights, Query Hash y estadísticas
orden: 80
busqueda:
  - Query Insights, Query Hash y estadísticas
  - ver estadísticas de operadores
plantilla: curso
---

## Explicación

Query Insights señala patrones diagnosticables; los hashes agrupan consultas similares y las estadísticas describen operadores ejecutados.

## Ejemplo [1] · Ver estadísticas de operadores

```sql
SELECT SUM(AMOUNT) FROM ORDERS WHERE STATUS='completed';
SELECT OPERATOR_TYPE,OPERATOR_STATISTICS FROM TABLE(GET_QUERY_OPERATOR_STATS(LAST_QUERY_ID()));
```

### Resultado

Operadores y estadísticas disponibles de la consulta anterior.

## Para recordar

Agrupar por hash ayuda a priorizar consultas recurrentes, no sustituye verificar cada plan.

## Nota

Requiere permisos sobre la consulta y una ejecución con perfil disponible.
