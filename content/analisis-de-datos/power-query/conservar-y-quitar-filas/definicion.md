---
titulo: Conservar y quitar filas
orden: 10
busqueda:
  - Keep Rows
  - Remove Rows
  - FirstN
  - Skip
plantilla: curso
---

## Explicación

Las operaciones posicionales conservan o descartan filas por su posición, no por una condición de negocio.

## Ejemplo [1] · Conservar los dos primeros pedidos por id

```powerquery
Table.FirstN(Table.Sort(Pedidos, {{"id", Order.Ascending}}), 2)
```

Inicio > Conservar filas > Conservar filas superiores.

### Resultado

Ids 101 y 102.

## Para recordar

Ordena primero si la posición tiene significado.
