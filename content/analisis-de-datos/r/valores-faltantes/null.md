---
titulo: "NULL"
orden: 40
busqueda:
  - "NULL"
  - lista vacía
  - eliminar columna
plantilla: curso
---

## Explicación

`is.null()` comprueba ausencia de objeto; una asignación NULL a una columna puede eliminarla.

## Ejemplo [1] · Comprobar ausencia

```r probar
c(is.null(NULL), is.null(NA), is.null(numeric(0)))
```

Solo el primer objeto es NULL.

### Resultado

`c(TRUE, FALSE, FALSE)`.

## Para recordar

NULL no es lo mismo que NA ni que un vector vacío.
