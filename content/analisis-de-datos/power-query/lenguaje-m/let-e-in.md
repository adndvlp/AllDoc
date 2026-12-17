---
titulo: let e in
orden: 20
busqueda:
  - let in
  - pasos M
  - variable
plantilla: curso
---

## Explicación

`let` define valores con nombre; `in` selecciona el valor que devuelve la expresión.

## Ejemplo [1] · Obtener el importe con descuento

```powerquery
let
    Precio = 200,
    Descuento = 0.1,
    Neto = Precio * (1 - Descuento)
in
    Neto
```

Neto depende de Precio y Descuento.

### Resultado

180\.

## Para recordar

Las definiciones se separan por comas; `in` devuelve una expresión.
