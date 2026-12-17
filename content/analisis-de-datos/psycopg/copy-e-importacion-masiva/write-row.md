---
titulo: write_row
orden: 20
busqueda:
  - write_row
  - Importar una fila con NULL
  - COPY e importación masiva
plantilla: curso
---

## Explicación

Adapta una secuencia de valores Python a una fila COPY. Se usa con COPY FROM STDIN sin opciones de formato CSV.

## Ejemplo [1] · Importar una fila con NULL

```python
cur.execute("CREATE TEMP TABLE carga_filas (id int, nota text)")
with cur.copy("COPY carga_filas FROM STDIN") as cp:
    cp.write_row((1,None))
print(cur.execute("SELECT * FROM carga_filas").fetchall())
```

No concatenar manualmente tabulaciones o comillas para filas Python.

### Resultado

`[(1, None)]`.

## Para recordar

No concatenar manualmente tabulaciones o comillas para filas Python.
