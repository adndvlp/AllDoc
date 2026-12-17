---
titulo: BLOB y acceso binario
orden: 10
busqueda:
  - BLOB
  - binario
  - bytes
plantilla: curso
---

## Explicación

Un BLOB conserva bytes sin interpretarlos como texto. sqlite3 acepta bytes directamente.

## Ejemplo [1] · Guardar un contenido binario

```python probar
con.execute("CREATE TABLE archivos(id INTEGER PRIMARY KEY, datos BLOB)")
con.execute("INSERT INTO archivos VALUES (?, ?)", (1, b"ABC"))
print(con.execute("SELECT datos FROM archivos WHERE id=1").fetchone())
```

El valor se recupera sin decodificar.

### Resultado

`(b'ABC',)`.

## Para recordar

Usa BLOB para contenido binario y TEXT para texto.
