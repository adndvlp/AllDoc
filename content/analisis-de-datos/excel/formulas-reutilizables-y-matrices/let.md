---
titulo: LET
orden: 20
busqueda:
  - LET
  - variables
plantilla: curso
---

## Explicación

Asigna nombres a valores o cálculos dentro de la misma fórmula.

## Ejemplo [1] · Calcular ticket

```excel probar
=LET(total,SUM(tSales[amount]),n,COUNT(tSales[order_id]),total/n)
```

El último argumento devuelve el resultado.

### Resultado

262.5.

## Para recordar

El último argumento devuelve el resultado.

## Nota

Excel 2021/2024 o Microsoft 365.
