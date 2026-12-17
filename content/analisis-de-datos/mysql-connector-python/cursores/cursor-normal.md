---
titulo: Cursor normal
orden: 20
busqueda:
  - tuple
  - cursor normal
plantilla: curso
---

## Explicación

Un cursor normal devuelve filas como tuplas con el orden de columnas del SELECT.

## Ejemplo [1] · Leer dos columnas

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    cur.execute("SELECT customer_id, name FROM customers ORDER BY customer_id LIMIT 2")
    print(cur.fetchall())
```

### Resultado

[(1, 'Ana'), (2, 'Luis')].

## Para recordar

Una fila de una columna sigue siendo una tupla.
