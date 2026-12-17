---
titulo: Tipos de datos
orden: 10
busqueda:
  - typeof
  - class
  - tipos
plantilla: curso
---

## Explicación

R distingue el tipo interno de un objeto de su clase, que determina comportamientos como impresión y métodos.

## Ejemplo [1] · Inspeccionar un número

```r probar
c(tipo = typeof(10), clase = class(10))
```

Un literal decimal o entero sin `L` es double.

### Resultado

`c(tipo = "double", clase = "numeric")`.

## Para recordar

`typeof()` inspecciona almacenamiento; `class()` describe comportamiento.
