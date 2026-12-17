---
titulo: fetchmany()
orden: 30
busqueda:
  - fetchmany
  - lotes
plantilla: curso
---

## Explicación

Devuelve hasta size filas pendientes; una lista vacía indica fin.

## Ejemplo [1] · Leer en lotes de tres

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    cur.execute("SELECT customer_id FROM customers ORDER BY customer_id")
    print(cur.fetchmany(3))
    print(cur.fetchmany(3))
    print(cur.fetchmany(3))
```

### Resultado

[(1,), (2,), (3,)], [(4,)], [].

## Para recordar

No presupongas que el último lote tiene el tamaño pedido.
