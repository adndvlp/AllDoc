---
titulo: Funciones y each
orden: 50
busqueda:
  - each
  - _
  - lambda
  - función M
plantilla: curso
---

## Explicación

Una función recibe argumentos y devuelve un valor; `each` abrevia una función de un argumento.

## Ejemplo [1] · Duplicar un importe

```powerquery
let Doble = (x as number) as number => x * 2 in Doble(50)
```

El tipo del argumento es number y el resultado también.

### Resultado

100\.

## Para recordar

`each [importe]` equivale a `(_) => _[importe]` cuando el argumento es un registro.
