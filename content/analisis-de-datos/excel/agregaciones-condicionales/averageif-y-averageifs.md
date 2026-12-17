---
titulo: AVERAGEIF y AVERAGEIFS
orden: 60
busqueda:
  - PROMEDIO.SI
  - PROMEDIO.SI.CONJUNTO
plantilla: curso
---

## Explicación

Promedian valores seleccionados por uno o varios criterios.

## Ejemplo [1] · Ticket de Store completado

```excel probar
=AVERAGEIFS(tSales[amount],tSales[channel],"Store",tSales[status],"completed")
```

AVERAGEIFS recibe el rango del promedio primero.

### Resultado

200\.

## Para recordar

AVERAGEIFS recibe el rango del promedio primero.
