---
titulo: Rendimiento y diagnóstico
orden: 10
busqueda:
  - Rendimiento y diagnóstico
  - Definición
  - localizar una consulta de ventas
plantilla: curso
---

## Explicación

Optimizar implica identificar el trabajo costoso y reducir lecturas, movimiento de datos o esperas sin cambiar el resultado.

## Ejemplo [1] · Localizar una consulta de ventas

```sql
ALTER SESSION SET QUERY_TAG='alldoc-performance';
SELECT SUM(AMOUNT) FROM ORDERS WHERE STATUS='completed';
```

### Resultado

1300 y una consulta identificable por QUERY_TAG en el historial.

## Para recordar

Mide antes y después con la misma carga y condiciones de caché.
