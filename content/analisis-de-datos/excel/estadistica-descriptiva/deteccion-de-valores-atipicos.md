---
titulo: Detección de valores atípicos
orden: 80
busqueda:
  - outlier
  - IQR
  - atípicos
plantilla: curso
---

## Explicación

Una regla estadística marca observaciones inusuales para investigar.

## Ejemplo [1] · Aplicar regla IQR

```excel probar
=LET(cuartiluno,QUARTILE.INC(tSales[amount],1),cuartiltres,QUARTILE.INC(tSales[amount],3),MAX(tSales[amount])>cuartiltres+1.5*(cuartiltres-cuartiluno))
```

Un outlier no es automáticamente un error.

### Resultado

TRUE (Q1=175, Q3=300, límite superior=487.5).

## Para recordar

Un outlier no es automáticamente un error.

## Nota

LET requiere Excel 2021/2024 o 365; puede sustituirse por cálculos separados.
