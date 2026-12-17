---
titulo: Listas, registros y datos anidados
orden: 10
busqueda:
  - expandir JSON
  - anidado
  - record list table
plantilla: curso
---

## Explicación

Una columna puede contener listas, registros o tablas; la expansión convierte su contenido en filas o columnas.

## Ejemplo [1] · Expandir registros de un JSON

```powerquery
Table.FromRecords(Json.Document("[{""id"":1,""importe"":100},{""id"":2,""importe"":200}]"))
```

El JSON contiene una lista de registros con los mismos campos.

### Resultado

2 filas con id e importe: (1,100),(2,200).

## Para recordar

Antes de expandir identifica el tipo de cada valor.
