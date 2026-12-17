---
titulo: Medición
orden: 50
busqueda:
  - benchmark
  - latency
  - perf_counter
plantilla: curso
---

## Explicación

perf_counter permite medir el tiempo de una operación en Python.

## Ejemplo [1] · Medir consulta y recuperación

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    from time import perf_counter
    inicio = perf_counter()
    cur.execute("SELECT * FROM orders")
    filas = cur.fetchall()
    print(len(filas), perf_counter()-inicio)
```

### Resultado

5 y una duración variable en segundos.

## Para recordar

Distingue ejecución, transferencia y transformación; repite mediciones representativas.
