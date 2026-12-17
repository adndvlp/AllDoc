---
titulo: EXPLAIN e índices
orden: 40
busqueda:
  - explain
  - index
  - plan
  - sargabilidad
plantilla: curso
---

## Explicación

EXPLAIN describe el plan del servidor; los índices pueden reducir lecturas según filtros y joins.

## Ejemplo [1] · Inspeccionar un acceso por clave

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    cur.execute("EXPLAIN SELECT * FROM orders WHERE order_id=101")
    print(cur.column_names)
    print(cur.fetchall())
```

### Resultado

Columnas del plan y una fila de acceso a orders; el optimizador puede usar PRIMARY.

## Para recordar

No evalúes el rendimiento por una sola medición ni por el número de líneas de Python.
