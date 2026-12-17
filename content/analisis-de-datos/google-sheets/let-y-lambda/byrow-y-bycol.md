---
titulo: BYROW y BYCOL
orden: 70
busqueda:
  - BYROW y BYCOL
  - sumar por fila
plantilla: curso
---

## Explicación

Aplican una LAMBDA a cada fila o columna de una matriz.

## Ejemplo [1] · Sumar por fila

```excel probar
=BYROW({1,2;3,4},LAMBDA(fila,SUM(fila)))
```

### Resultado

3,7 en columna.

## Para recordar

Cada fila o columna produce un resultado escalar.
