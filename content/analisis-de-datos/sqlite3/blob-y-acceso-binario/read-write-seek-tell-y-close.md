---
titulo: read(), write(), seek(), tell() y close()
orden: 30
busqueda:
  - Blob.read Blob.write Blob.seek Blob.tell Blob.close
plantilla: curso
---

## Explicación

Blob se comporta como un archivo de tamaño fijo con posición de lectura y escritura.

## Ejemplo [1] · Leer y modificar parte del contenido

```python probar
con.execute("CREATE TABLE archivos(id INTEGER PRIMARY KEY, datos BLOB)")
con.execute("INSERT INTO archivos VALUES (1, x'41424344')")
with con.blobopen("archivos", "datos", 1) as blob:
    print(blob.read(2), blob.tell())
    blob.seek(1)
    blob.write(b"X")
    print(blob[:], blob[0], len(blob))
```

Se puede usar indexación y slicing; el tamaño permanece en cuatro bytes.

### Resultado

`b'AB' 2`; `b'AXCD' 65 4`.

## Para recordar

Usa with o close para liberar el recurso.
