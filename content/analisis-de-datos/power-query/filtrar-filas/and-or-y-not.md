---
titulo: AND, OR y NOT
orden: 30
busqueda:
  - filtros múltiples
  - AND OR NOT
plantilla: curso
---

## Explicación

`and` exige ambas condiciones, `or` acepta cualquiera y `not` niega una condición.

## Ejemplo [1] · Elegir pedidos válidos de importe alto

```powerquery
Table.SelectRows(Pedidos, each ([estado] = "completado" or [estado] = "pendiente") and not ([importe] < 150))
```

Se acepta el estado indicado y el importe mínimo.

### Resultado

Ids 102,104,105,107.

## Para recordar

Usa paréntesis para agrupar condiciones.
