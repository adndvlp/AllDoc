---
titulo: COPY binario
orden: 60
busqueda:
  - COPY binario
  - Cargar un entero binario
  - COPY e importación masiva
plantilla: curso
---

## Explicación

El formato binario requiere coincidencia exacta de tipos. `set_types()` es importante porque PostgreSQL no aplica los mismos casts que en INSERT.

## Ejemplo [1] · Cargar un entero binario

```python
cur.execute("CREATE TEMP TABLE carga_bin (id int4)")
with cur.copy("COPY carga_bin FROM STDIN (FORMAT BINARY)") as cp:
    cp.set_types(["int4"])
    cp.write_row((7,))
print(cur.execute("SELECT id FROM carga_bin").fetchone())
```

No enviar un entero adaptado a SMALLINT a una columna INTEGER sin ajustar el tipo.

### Resultado

`(7,)`.

## Para recordar

No enviar un entero adaptado a SMALLINT a una columna INTEGER sin ajustar el tipo.
