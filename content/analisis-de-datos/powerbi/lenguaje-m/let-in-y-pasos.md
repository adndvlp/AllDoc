---
titulo: let, in y pasos
orden: 20
busqueda:
  - let in
  - applied steps
  - sintaxis M
plantilla: curso
---

## Explicación

`let` nombra expresiones; `in` define el resultado devuelto. Los nombres con espacios se escriben `#"Nombre"`.

## Ejemplo [1] · Devolver columnas seleccionadas

```powerquery
let
    Fuente = Clientes,
    #"Solo pais" = Table.SelectColumns(Fuente, {"Pais"})
in
    #"Solo pais"
```

### Resultado

Cuatro filas, columna Pais.

## Para recordar

El último paso devuelto lo determina in.
