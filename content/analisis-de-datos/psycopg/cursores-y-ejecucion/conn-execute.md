---
titulo: conn.execute
orden: 40
busqueda:
  - conn.execute
  - Obtener la cantidad de pedidos
  - Cursores y ejecución
plantilla: curso
---

## Explicación

Es un atajo que crea un cursor y ejecuta una consulta en la conexión.

## Ejemplo [1] · Obtener la cantidad de pedidos

```python
print(conn.execute("SELECT COUNT(*) FROM pedidos").fetchone())
```

Útil cuando solo necesitas una instrucción y su resultado.

### Resultado

`(5,)`.

## Para recordar

Útil cuando solo necesitas una instrucción y su resultado.
