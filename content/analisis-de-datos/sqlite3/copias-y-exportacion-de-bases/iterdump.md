---
titulo: iterdump()
orden: 30
busqueda:
  - iterdump
  - dump
  - exportar SQL
plantilla: curso
---

## Explicación

Genera sentencias SQL que reconstruyen una base.

## Ejemplo [1] · Reconstruir desde un script

```python probar
script = "\n".join(con.iterdump())
with closing(sqlite3.connect(":memory:")) as destino:
    destino.executescript(script)
    print(destino.execute("SELECT COUNT(*) FROM pedidos").fetchone())
```

El volcado incluye estructura y registros.

### Resultado

`(5,)`.

## Para recordar

El resultado es texto SQL, no un archivo binario.

## Nota

Python 3.13+ admite filter para seleccionar objetos por patrón LIKE; considera dependencias de claves foráneas.
