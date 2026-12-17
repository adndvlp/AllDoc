---
titulo: Estadística y percentiles
orden: 40
busqueda:
  - corr
  - stddev
  - percentile
  - percentile_approx
plantilla: curso
---

## Explicación

Correlación mide asociación lineal, desviación estándar dispersión y percentiles posición en una distribución. La correlación no prueba causalidad.

## Ejemplo [1] · Calcular mediana exacta

```sql
SELECT percentile(amount,0.5) AS mediana FROM orders;
```

### Resultado

125.00 (promedio de los valores centrales 100 y 150).

## Para recordar

Distingue muestra y población cuando uses desviación estándar.
