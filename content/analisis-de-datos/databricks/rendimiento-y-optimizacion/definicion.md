---
titulo: Rendimiento y optimización
orden: 10
busqueda:
  - optimization
  - performance
  - query profile
plantilla: curso
---

## Explicación

Optimizar consiste en reducir trabajo, lectura de datos y costos sin cambiar la semántica del resultado. Mide un escenario representativo antes y después.

## Ejemplo [1] · Inspeccionar el plan de un filtro

```sql
EXPLAIN FORMATTED SELECT * FROM orders WHERE customer_id=1;
```

### Resultado

Plan con una lectura y filtro; los operadores concretos dependen del entorno.

## Para recordar

No confundas resultados correctos con resultados rápidos.
