---
titulo: stream_results y yield_per
orden: 20
busqueda:
  - stream_results y yield_per
  - Procesar dos pedidos por lote
plantilla: curso
---

## Explicación

Solicitan resultados en streaming o lotes de filas cuando el driver lo permite. yield_per también establece un tamaño de buffer.

## Ejemplo [1] · Procesar dos pedidos por lote

```python probar
with engine.connect() as c:
    with c.execution_options(yield_per=2).execute(select(pedidos.c.id).order_by(pedidos.c.id)) as r:
        print([list(b) for b in r.partitions()])
```

No todos los drivers tienen cursores de servidor. Evita all() si buscas limitar memoria.

### Resultado · Ver resultado

[[(101,), (102,)], [(103,), (104,)], [(105,), (106,)], [(107,)]]

## Para recordar

No todos los drivers tienen cursores de servidor. Evita all() si buscas limitar memoria.
