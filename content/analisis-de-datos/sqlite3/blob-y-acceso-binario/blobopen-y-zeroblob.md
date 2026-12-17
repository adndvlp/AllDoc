---
titulo: blobopen() y zeroblob()
orden: 20
busqueda:
  - blobopen
  - zeroblob
  - Blob
plantilla: curso
---

## Explicación

Abre un BLOB existente para lectura y escritura incremental; zeroblob reserva un tamaño fijo.

## Ejemplo [1] · Escribir tres bytes en un BLOB reservado

```python probar
con.execute("CREATE TABLE archivos(id INTEGER PRIMARY KEY, datos BLOB)")
con.execute("INSERT INTO archivos VALUES (1, zeroblob(3))")
with con.blobopen("archivos", "datos", 1) as blob:
    blob.write(b"ABC")
print(con.execute("SELECT datos FROM archivos").fetchone())
```

El identificador pasado es el ROWID de la fila.

### Resultado

`(b'ABC',)`.

## Para recordar

No puedes aumentar el tamaño mediante Blob.write.

## Nota

Python 3.11+. No funciona con tablas WITHOUT ROWID; readonly=True abre un BLOB sin permitir escritura.
