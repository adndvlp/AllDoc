---
titulo: Full load e incremental
orden: 50
busqueda:
  - full load
  - watermark
  - incremental load
plantilla: curso
---

## Explicación

Una carga completa procesa todo el origen; una incremental recupera solo registros nuevos o modificados.

## Ejemplo [1] · Extraer pedidos posteriores a una marca

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    ultimo_id = 103
    cur.execute("SELECT order_id FROM orders WHERE order_id>%s ORDER BY order_id",(ultimo_id,))
    print(cur.fetchall())
```

### Resultado

[(104,), (105,)].

## Para recordar

Un ID creciente sirve para nuevas inserciones, no para detectar modificaciones anteriores.

## Nota

En producción usa updated_at y una clave de desempate si necesitas detectar actualizaciones.
