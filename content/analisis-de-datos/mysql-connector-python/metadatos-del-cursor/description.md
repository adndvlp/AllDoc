---
titulo: description
orden: 20
busqueda:
  - description
  - FieldType
plantilla: curso
---

## Explicación

Describe las columnas; el primer elemento de cada descriptor es su nombre y el segundo su código de tipo.

## Ejemplo [1] · Obtener encabezados

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    cur.execute("SELECT name, amount FROM customers JOIN orders USING(customer_id)")
    print([d[0] for d in cur.description])
```

### Resultado

['name', 'amount'].

## Para recordar

Es None si la operación no produce columnas.
