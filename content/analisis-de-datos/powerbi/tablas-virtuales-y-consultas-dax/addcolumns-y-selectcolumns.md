---
titulo: ADDCOLUMNS y SELECTCOLUMNS
orden: 30
busqueda:
  - addcolumns
  - selectcolumns
  - projection
plantilla: curso
---

## Explicación

ADDCOLUMNS añade expresiones a una tabla; SELECTCOLUMNS proyecta y renombra campos partiendo de sus filas.

## Ejemplo [1] · Proyectar productos

```dax
EVALUATE
SELECTCOLUMNS(Productos, "Nombre", Productos[Producto], "Costo", Productos[Costo])
ORDER BY [Costo]
```

### Resultado

Mouse 40; Teclado 50; Silla 70.

## Para recordar

No confundir proyección con agregación.
