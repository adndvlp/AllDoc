---
titulo: Filtrar filas
orden: 10
busqueda:
  - filtrar
  - WHERE
  - SelectRows
plantilla: curso
---

## Explicación

`Table.SelectRows` conserva las filas que cumplen una condición.

## Ejemplo [1] · Quedarse con completados

```powerquery
Table.SelectRows(Pedidos, each [estado] = "completado")
```

Usa la flecha de filtro del encabezado estado en la interfaz.

### Resultado

5 filas, ids 101,102,104,105,107.

## Para recordar

El filtro evalúa una condición por fila.
