---
titulo: Parámetros y lenguaje M
orden: 100
busqueda:
  - M language
  - applied steps
  - parameter
plantilla: curso
---

## Explicación

M expresa cada transformación; un parámetro permite reutilizar valores en consultas.

## Ejemplo [1] · Filtrar con M

```powerquery
let
    Source = Excel.CurrentWorkbook(){[Name="tSales"]}[Content],
    Completed = Table.SelectRows(Source, each [status] = "completed")
in
    Completed
```

Los pasos posteriores dependen de los anteriores. Practica este ejemplo en Excel con las funciones indicadas en la ficha.

### Resultado

6 filas de pedidos completados.

## Para recordar

Los pasos posteriores dependen de los anteriores.

## Nota

Pega el código en Editor avanzado de una consulta del libro con tSales. El tipo de cada columna depende del origen; establece tipos explícitos cuando sean necesarios.
