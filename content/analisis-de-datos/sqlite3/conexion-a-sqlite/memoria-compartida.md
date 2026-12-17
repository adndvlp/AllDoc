---
titulo: Memoria compartida
orden: 70
busqueda:
  - shared cache
  - memoria compartida
plantilla: curso
---

## Explicación

Una URI nombrada con `mode=memory&cache=shared` permite compartir una base en RAM entre conexiones del mismo proceso.

## Ejemplo [1] · Compartir una tabla de prueba

```python probar
uri = "file:demo?mode=memory&cache=shared"
with closing(sqlite3.connect(uri, uri=True)) as a, \
     closing(sqlite3.connect(uri, uri=True)) as b:
    a.execute("CREATE TABLE prueba(id INTEGER)")
    print(b.execute("SELECT COUNT(*) FROM prueba").fetchone())
```

Ambas conexiones usan exactamente la misma URI.

### Resultado

`(0,)`.

## Para recordar

La base vive mientras quede abierta al menos una conexión.
