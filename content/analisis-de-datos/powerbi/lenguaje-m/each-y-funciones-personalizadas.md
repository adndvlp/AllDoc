---
titulo: each y funciones personalizadas
orden: 40
busqueda:
  - each
  - custom function
  - lambda
plantilla: curso
---

## Explicación

`each` abrevia una función de un argumento; una función explícita usa `(x) => expresión`.

## Ejemplo [1] · Aplicar tarifa a cantidades

```powerquery
let
    Tarifa = (n as number) as number => n * 5,
    Resultado = Table.AddColumn(Pedidos, "Tarifa", each Tarifa([Cantidad]), type number)
in
    Resultado
```

### Resultado

Pedido 6: Tarifa 15.

## Para recordar

Reutiliza lógica mediante funciones.
