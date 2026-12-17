---
titulo: sync y errores de pipeline
orden: 50
busqueda:
  - sync y errores de pipeline
  - Sincronizar dos operaciones
  - Rendimiento y protocolo
plantilla: curso
---

## Explicación

`sync()` marca un punto de sincronización y procesa respuestas pendientes. Un fallo puede abortar las instrucciones posteriores del segmento hasta la sincronización.

## Ejemplo [1] · Sincronizar dos operaciones

```python
with conn.pipeline() as p:
    a = conn.execute("SELECT 10")
    p.sync()
    print(a.fetchone())
    b = conn.execute("SELECT 20")
print(b.fetchone())
```

Manejar fallos de transacción incluso en pipeline.

### Resultado

`(10,)` y `(20,)`.

## Para recordar

Manejar fallos de transacción incluso en pipeline.

## Nota

Las variantes `Pipeline` y `AsyncPipeline` tienen gestión equivalente; en async se espera sync con await.
