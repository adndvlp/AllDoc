---
titulo: Dividir y combinar columnas
orden: 10
busqueda:
  - Split Column
  - Merge Columns
  - separar columnas
plantilla: curso
---

## Explicación

Dividir separa un campo en varios; combinar reúne varios campos en uno.

## Ejemplo [1] · Separar código y canal

```powerquery
Table.SplitColumn(#table({"codigo"}, {{"101-Web"},{"102-Tienda"}}), "codigo", Splitter.SplitTextByDelimiter("-"), {"id","canal"})
```

Transformar > Dividir columna > Por delimitador.

### Resultado

Dos filas: ("101","Web"), ("102","Tienda").

## Para recordar

No confundas combinar columnas con Merge Queries, que une tablas.
