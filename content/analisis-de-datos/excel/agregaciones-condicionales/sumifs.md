---
titulo: SUMIFS
orden: 30
busqueda:
  - SUMAR.SI.CONJUNTO
  - múltiples filtros
plantilla: curso
---

## Explicación

Suma valores cuando se cumplen todos los criterios.

## Ejemplo [1] · Ventas Online completadas

```excel probar
=SUMIFS(tSales[amount],tSales[channel],"Online",tSales[status],"completed")
```

El rango de suma va primero.

### Resultado

800\.

## Para recordar

El rango de suma va primero.
