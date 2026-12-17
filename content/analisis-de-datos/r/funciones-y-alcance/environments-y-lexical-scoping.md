---
titulo: Environments y lexical scoping
orden: 40
busqueda:
  - environment
  - scope
  - closure
  - alcance
plantilla: curso
---

## Explicación

Un entorno contiene asociaciones entre nombres y objetos. Las funciones buscan nombres libres en el entorno en que fueron definidas.

## Ejemplo [1] · Crear una función con tasa fija

```r probar
crear_tasa <- function(tasa) function(x) x * tasa
iva <- crear_tasa(0.16)
iva(100)
```

La función interna conserva tasa.

### Resultado

`16`.

## Para recordar

Una closure conserva acceso a su entorno de creación.
