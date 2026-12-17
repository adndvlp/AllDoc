---
titulo: Lista de valores
orden: 40
busqueda:
  - IN
  - filtro por lista
  - List.Contains
plantilla: curso
---

## Explicación

`List.Contains` comprueba si un valor pertenece a una lista.

## Ejemplo [1] · Seleccionar pedidos de dos clientes

```powerquery
Table.SelectRows(Pedidos, each List.Contains({1,3}, [cliente]))
```

La pertenencia se comprueba por fila.

### Resultado

Ids 101,102,105,106,107.

## Para recordar

La lista indica qué valores aceptas.
