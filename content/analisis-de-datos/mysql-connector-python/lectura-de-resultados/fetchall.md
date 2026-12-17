---
titulo: fetchall()
orden: 40
busqueda:
  - fetchall
  - cursor agotado
plantilla: curso
---

## Explicación

Recupera todas las filas restantes, no las ya consumidas.

## Ejemplo [1] · Leer lo que queda

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    cur.execute("SELECT customer_id FROM customers ORDER BY customer_id")
    print(cur.fetchone())
    print(cur.fetchall())
```

### Resultado

(1,) y [(2,), (3,), (4,)].

## Para recordar

Una segunda lectura no reinicia el resultado.
