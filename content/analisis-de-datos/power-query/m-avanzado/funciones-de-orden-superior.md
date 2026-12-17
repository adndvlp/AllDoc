---
titulo: Funciones de orden superior
orden: 20
busqueda:
  - higher order functions
  - función como argumento
plantilla: curso
---

## Explicación

Una función de orden superior recibe o devuelve otra función, como List.Transform.

## Ejemplo [1] · Aplicar una función a tres números

```powerquery
let Doble = (x as number) as number => 2*x in List.Transform({1,2,3},Doble)
```

List.Transform invoca Doble para cada elemento.

### Resultado

{2,4,6}.

## Para recordar

Pasa la función, no el resultado de invocarla, si la operación espera una función.
