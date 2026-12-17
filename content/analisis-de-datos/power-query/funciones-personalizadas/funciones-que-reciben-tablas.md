---
titulo: Funciones que reciben tablas
orden: 30
busqueda:
  - función tabla
  - transformar archivos
  - parámetro tabla
plantilla: curso
---

## Explicación

Una función puede aplicar un conjunto de transformaciones a tablas con un esquema común.

## Ejemplo [1] · Reutilizar un filtro

```powerquery
let Validar = (t as table) as table => Table.SelectRows(t, each [estado] = "completado") in Validar(Pedidos)
```

La función devuelve una tabla filtrada.

### Resultado

5 filas, ids 101,102,104,105,107.

## Para recordar

Comprueba que las columnas esperadas existan en cada entrada.
