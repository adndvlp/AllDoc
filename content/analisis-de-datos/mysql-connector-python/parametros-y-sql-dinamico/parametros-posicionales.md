---
titulo: Parámetros posicionales
orden: 20
busqueda:
  - "%s"
  - tupla
  - posición
plantilla: curso
---

## Explicación

%s marca un valor, sin importar si es número o texto.

## Ejemplo [1] · Filtrar por estado y monto

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    cur.execute("SELECT order_id FROM orders WHERE status=%s AND amount>%s ORDER BY order_id", ("completed",500))
    print(cur.fetchall())
```

### Resultado

[(101,), (103,)].

## Para recordar

No pongas comillas alrededor de %s; una tupla individual lleva coma.
