---
titulo: SQL a Excel
orden: 30
busqueda:
  - SQL
  - cursor
  - sqlite3
  - exportar consulta
plantilla: curso
---

## Explicación

Una consulta devuelve registros que puedes escribir como filas; sqlite3 sirve para demostrar la integración sin servidor externo.

## Ejemplo [1] · Exportar resultados de una consulta SQL

```python probar
import sqlite3
with sqlite3.connect(':memory:') as con:
    con.execute('CREATE TABLE ventas(producto TEXT, unidades INTEGER)')
    con.executemany('INSERT INTO ventas VALUES (?,?)',[('Mouse',5),('Laptop',2),('Mouse',2)])
    cur = con.execute('SELECT producto,SUM(unidades) AS total FROM ventas GROUP BY producto ORDER BY producto')
    h = wb.create_sheet('SQL')
    h.append([d[0] for d in cur.description])
    for fila in cur:
        h.append(fila)
print(list(h.values))
```

### Resultado

[('producto','total'),('Laptop',2),('Mouse',7)] (las tuplas de texto se muestran con espacios tras las comas en Python).

## Para recordar

SQL obtiene los datos; openpyxl crea el archivo y su presentación.
