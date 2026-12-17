---
titulo: Control de calidad y conciliación
orden: 10
busqueda:
  - data quality
  - control totals
  - reconciliación
plantilla: curso
---

## Explicación

La validación analítica verifica que los datos y cálculos sean completos, coherentes y reconciliables.

## Ejemplo [1] · Comprobar total

```excel probar
=SUM(tSales[amount])-SUMPRODUCT(tSales[quantity],tSales[unit_price])
```

Una fórmula sin error no garantiza un resultado correcto.

### Resultado

0\.

## Para recordar

Una fórmula sin error no garantiza un resultado correcto.
