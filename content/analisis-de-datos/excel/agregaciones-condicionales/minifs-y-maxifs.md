---
titulo: MINIFS y MAXIFS
orden: 70
busqueda:
  - MIN.SI.CONJUNTO
  - MAX.SI.CONJUNTO
plantilla: curso
---

## Explicación

Obtienen extremos numéricos entre filas que cumplen criterios.

## Ejemplo [1] · Extremos completados

```excel probar
=MINIFS(tSales[amount],tSales[status],"completed")
=MAXIFS(tSales[amount],tSales[status],"completed")
```

No confundir máximo filtrado con máximo de toda la tabla.

### Resultado

100 y 300.

## Para recordar

No confundir máximo filtrado con máximo de toda la tabla.
