---
titulo: Condicionales y control de flujo
orden: 10
busqueda:
  - if
  - else
  - condición
plantilla: curso
---

## Explicación

`if` y `else` eligen qué instrucciones ejecutar según una condición de longitud uno.

## Ejemplo [1] · Evaluar una meta de venta

```r probar
venta <- 120
if (venta >= 100) "meta" else "pendiente"
```

Solo se ejecuta la rama elegida.

### Resultado

`"meta"`.

## Para recordar

`if` no procesa un vector de condiciones elemento a elemento.
