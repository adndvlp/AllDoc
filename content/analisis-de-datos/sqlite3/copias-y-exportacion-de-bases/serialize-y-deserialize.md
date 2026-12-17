---
titulo: serialize() y deserialize()
orden: 40
busqueda:
  - serialize
  - deserialize
  - bytes
plantilla: curso
---

## Explicación

serialize obtiene una representación binaria de una base; deserialize carga esos bytes en una conexión.

## Ejemplo [1] · Clonar una base con bytes

```python probar
datos = con.serialize()
with closing(sqlite3.connect(":memory:")) as destino:
    destino.deserialize(datos)
    print(destino.execute("SELECT COUNT(*) FROM clientes").fetchone())
```

La conexión de destino queda asociada a la base deserializada.

### Resultado

`(4,)`.

## Para recordar

No equivale a JSON ni a un dump SQL.

## Nota

Python 3.11+ y compilación con las API de serialización de SQLite. No deserialices durante una transacción de lectura o respaldo activo.
