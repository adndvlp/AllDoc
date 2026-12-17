---
titulo: CONTAINS
orden: 60
busqueda:
  - contains
  - comprobar existencia
plantilla: curso
---

## Explicación

Comprueba si una tabla contiene una fila con determinadas combinaciones de columna y valor.

## Ejemplo [1] · Verificar si existe un producto

```dax
Existe Mouse = CONTAINS(Productos, Productos[Producto], "Mouse")
```

### Resultado

TRUE sin filtros.

## Para recordar

Devuelve TRUE o FALSE, no una fila.
