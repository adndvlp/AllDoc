---
titulo: Streaming y fetchmany
orden: 20
busqueda:
  - chunking
  - streaming
  - memory
plantilla: curso
---

## Explicación

Un cursor sin búfer con fetchmany limita las filas retenidas por cada lote.

## Ejemplo [1] · Contar filas por lotes

```python
with abrir() as cnx, cnx.cursor(buffered=False) as cur:
    cur.execute("SELECT order_id FROM orders ORDER BY order_id")
    while lote := cur.fetchmany(2):
        print(len(lote))
```

### Resultado

2, 2, 1.

## Para recordar

No uses fetchall para resultados enormes si solo necesitas procesarlos secuencialmente.
