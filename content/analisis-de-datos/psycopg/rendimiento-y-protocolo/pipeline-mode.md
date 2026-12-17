---
titulo: Pipeline mode
orden: 40
busqueda:
  - Pipeline mode
  - Enviar dos consultas en pipeline
  - Rendimiento y protocolo
plantilla: curso
---

## Explicación

El modo pipeline permite enviar varias operaciones sin esperar cada respuesta individualmente, reduciendo viajes de red.

## Ejemplo [1] · Enviar dos consultas en pipeline

```python
with conn.pipeline():
    a = conn.execute("SELECT 1")
    b = conn.execute("SELECT 2")
print(a.fetchone(), b.fetchone())
```

No implica ejecutar consultas simultáneamente en el servidor.

### Resultado

`(1,) (2,)`.

## Para recordar

No implica ejecutar consultas simultáneamente en el servidor.

## Nota

Requiere soporte de pipeline en libpq; no todos los tipos de operación se admiten, incluido COPY.
