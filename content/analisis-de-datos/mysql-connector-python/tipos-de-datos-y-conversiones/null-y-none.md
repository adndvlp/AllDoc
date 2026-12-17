---
titulo: NULL y None
orden: 40
busqueda:
  - "null"
  - none
  - nulos
plantilla: curso
---

## Explicación

SQL NULL se recibe como None y viceversa.

## Ejemplo [1] · Detectar un valor nulo

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    cur.execute("SELECT country FROM customers WHERE customer_id=4")
    print(cur.fetchone()[0] is None)
```

### Resultado

True.

## Para recordar

Comprueba con is None en Python.
