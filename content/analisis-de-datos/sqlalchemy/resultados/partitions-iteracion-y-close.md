---
titulo: partitions(), iteración y close()
orden: 100
busqueda:
  - partitions(), iteración y close()
  - Leer IDs por lotes
plantilla: curso
---

## Explicación

partitions(n) divide el resultado en lotes; close() libera el cursor.

## Ejemplo [1] · Leer IDs por lotes

```python probar
with engine.connect() as conn:
    with conn.execute(select(clientes.c.id).order_by(clientes.c.id)) as r:
        for lote in r.partitions(2):
            print(lote)
```

Consume por bloques para no construir una lista completa.

### Resultado · Ver resultado

```text
[(1,), (2,)]
[(3,), (4,)]
[(5,)]
```

## Para recordar

Consume por bloques para no construir una lista completa.
