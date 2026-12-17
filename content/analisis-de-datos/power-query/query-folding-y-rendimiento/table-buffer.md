---
titulo: Table.Buffer
orden: 40
busqueda:
  - buffer
  - caché
  - Table.Buffer
  - rendimiento
plantilla: curso
---

## Explicación

`Table.Buffer` materializa superficialmente una tabla en memoria; puede impedir plegado posterior y no siempre mejora velocidad.

## Ejemplo [1] · Materializar una tabla pequeña

```powerquery
Table.RowCount(Table.Buffer(Pedidos))
```

Buffer no cambia el número de filas de esta tabla.

### Resultado

7; no se afirma una mejora de rendimiento.

## Para recordar

No lo uses por defecto; mide antes y después. No es una caché persistente entre actualizaciones.
