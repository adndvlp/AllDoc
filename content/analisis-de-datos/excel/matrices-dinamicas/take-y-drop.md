---
titulo: TAKE y DROP
orden: 80
busqueda:
  - top n
  - take
  - drop
plantilla: curso
---

## Explicación

Extraen o descartan filas o columnas desde el inicio o final de una matriz.

## Ejemplo [1] · Obtener los dos pedidos mayores

```excel probar
=TAKE(SORTBY(tSales[order_id],tSales[amount],-1,tSales[order_id],1),2)
```

Un número negativo cuenta desde el extremo final.

### Resultado

103 y 102.

## Para recordar

Un número negativo cuenta desde el extremo final.

## Nota

Microsoft 365 / Excel 2024; para versiones antiguas usa un filtro Top N u ordena y selecciona.
