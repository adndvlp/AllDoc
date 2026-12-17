---
titulo: JSON
orden: 40
busqueda:
  - JSON
  - API
  - datos anidados
plantilla: curso
---

## Explicación

`jsonlite::fromJSON()` convierte JSON en objetos R; `toJSON()` serializa objetos.

## Ejemplo [1] · Leer registros JSON

```r probar
jsonlite::fromJSON('[{"id":1,"monto":100},{"id":2,"monto":200}]')
```

El arreglo de objetos homogéneos se simplifica a tabla.

### Resultado

Data frame con dos filas `(1,100)` y `(2,200)`.

## Para recordar

Verifica si la salida es lista o data frame.

## Nota

Requiere jsonlite.
