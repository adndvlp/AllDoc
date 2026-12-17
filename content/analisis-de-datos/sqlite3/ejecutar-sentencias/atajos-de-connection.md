---
titulo: Atajos de Connection
orden: 50
busqueda:
  - connection.execute
  - sin cursor
  - atajo
plantilla: curso
---

## Explicación

`Connection.execute`, `executemany` y `executescript` crean un cursor implícito.

## Ejemplo [1] · Leer directamente desde la conexión

```python probar
print(con.execute("SELECT COUNT(*) FROM pedidos").fetchone())
```

El cursor retornado permite encadenar la lectura.

### Resultado

`(5,)`.

## Para recordar

No hace falta cursor() para consultas sencillas.
