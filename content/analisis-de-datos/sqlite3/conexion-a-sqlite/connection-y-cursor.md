---
titulo: Connection y Cursor
orden: 40
busqueda:
  - connection
  - cursor
  - cursor()
plantilla: curso
---

## Explicación

Connection representa la sesión con la base; Cursor representa la ejecución y lectura de una consulta.

## Ejemplo [1] · Crear un cursor explícito

```python probar
cur = con.cursor()
cur.execute("SELECT nombre FROM clientes WHERE id = 1")
print(cur.fetchone())
cur.close()
```

Puedes crear varios cursores de una conexión.

### Resultado

`('Ana',)`.

## Para recordar

La conexión administra transacciones; el cursor consume filas.
