---
titulo: write y CSV
orden: 30
busqueda:
  - write y CSV
  - Importar CSV desde memoria
  - COPY e importación masiva
plantilla: curso
---

## Explicación

`write()` envía un bloque en el formato solicitado por COPY. Con CSV, el archivo debe contener datos compatibles con el orden y los tipos de columnas.

## Ejemplo [1] · Importar CSV desde memoria

```python
from io import StringIO
archivo = StringIO("id,nombre\n1,Ana\n2,Luis\n")
cur.execute("CREATE TEMP TABLE carga_csv (id int, nombre text)")
with cur.copy("COPY carga_csv FROM STDIN WITH (FORMAT CSV, HEADER)") as cp:
    while bloque := archivo.read(8192):
        cp.write(bloque)
print(cur.execute("SELECT COUNT(*) FROM carga_csv").fetchone())
```

Si ya tienes CSV preparado, envíalo por bloques, no por write_row con FORMAT CSV.

### Resultado

`(2,)`.

## Para recordar

Si ya tienes CSV preparado, envíalo por bloques, no por write_row con FORMAT CSV.
