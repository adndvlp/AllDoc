---
titulo: prepare_threshold y prepared_max
orden: 30
busqueda:
  - prepare_threshold y prepared_max
  - Desactivar la preparación automática
  - Rendimiento y protocolo
plantilla: curso
---

## Explicación

`prepare_threshold` controla cuándo se prepara automáticamente; `prepared_max` limita las sentencias preparadas administradas. `None` desactiva la preparación automática.

## Ejemplo [1] · Desactivar la preparación automática

```python
with psycopg.connect(DSN, prepare_threshold=None) as c:
    c.prepared_max = 50
    print(c.execute("SELECT %s::int", (1,), prepare=False).fetchone())
```

`prepare=False` evita preparar esa ejecución.

### Resultado

`(1,)`; esta consulta no se prepara automáticamente.

## Para recordar

`prepare=False` evita preparar esa ejecución.
