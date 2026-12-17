---
titulo: Agrupar filas (Group By)
orden: 10
busqueda:
  - Group By
  - agrupar
  - GROUP BY
plantilla: curso
---

## Explicación

`Table.Group` crea un grupo por combinación de claves y devuelve agregaciones o tablas de cada grupo.

## Ejemplo [1] · Sumar importe por cliente

```powerquery
Table.Group(Pedidos, {"cliente"}, {{"total", each List.Sum([importe]), type number}})
```

Inicio > Agrupar por; elige cliente y Suma de importe.

### Resultado

3 filas (cliente,total): (1,600),(2,230),(3,200).

## Para recordar

La clave define la granularidad de la salida.
