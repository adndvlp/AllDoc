---
titulo: execute() con cursor
orden: 20
busqueda:
  - cursor.execute
  - consulta individual
plantilla: curso
---

## Explicación

Un cursor explícito permite reutilizar el objeto para ejecutar consultas sucesivas.

## Ejemplo [1] · Consultar dos totales

```python probar
cur = con.cursor()
cur.execute("SELECT COUNT(*) FROM clientes")
print(cur.fetchone())
cur.execute("SELECT COUNT(*) FROM pedidos")
print(cur.fetchone())
```

Se recupera el primer resultado antes de ejecutar la segunda consulta.

### Resultado

`(4,)` y `(5,)`.

## Para recordar

Cada execute reemplaza el resultado pendiente del cursor.
