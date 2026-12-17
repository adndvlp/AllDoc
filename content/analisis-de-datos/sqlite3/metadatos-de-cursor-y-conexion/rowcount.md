---
titulo: rowcount
orden: 30
busqueda:
  - rowcount
  - filas afectadas
plantilla: curso
---

## Explicación

Indica filas modificadas por INSERT, UPDATE, DELETE o REPLACE; para otras sentencias normalmente es -1.

## Ejemplo [1] · Contar modificaciones

```python probar
cur = con.execute("UPDATE clientes SET pais = 'Mexico' WHERE id = 4")
print(cur.rowcount)
print(con.execute("SELECT * FROM clientes").rowcount)
```

Con RETURNING, consume las filas antes de consultar rowcount.

### Resultado

`1`, `-1`.

## Para recordar

Para contar SELECT usa COUNT o lee las filas.
