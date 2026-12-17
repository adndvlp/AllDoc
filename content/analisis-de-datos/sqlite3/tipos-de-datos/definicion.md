---
titulo: Tipos de datos
orden: 10
busqueda:
  - NULL INTEGER REAL TEXT BLOB
plantilla: curso
---

## Explicación

SQLite tiene cinco clases de almacenamiento que sqlite3 convierte a tipos Python.

## Ejemplo [1] · Observar los tipos

```python probar
fila = con.execute("SELECT NULL, 42, 2.5, 'Ana', x'4142'").fetchone()
print(fila)
print([type(v).__name__ for v in fila])
```

La conversión ocurre al recuperar valores.

### Resultado

`(None, 42, 2.5, 'Ana', b'AB')`; `['NoneType', 'int', 'float', 'str', 'bytes']`.

## Para recordar

None corresponde a NULL; bytes a BLOB.
