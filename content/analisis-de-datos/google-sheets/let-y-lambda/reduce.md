---
titulo: REDUCE
orden: 50
busqueda:
  - REDUCE
  - sumar una serie
plantilla: curso
---

## Explicación

Recorre un array y actualiza un acumulador hasta producir un resultado final.

## Ejemplo [1] · Sumar una serie

```excel probar
=REDUCE(0,{10;20;30},LAMBDA(acc,x,acc+x))
```

### Resultado

60\.

## Para recordar

La LAMBDA recibe acumulador y valor actual.
