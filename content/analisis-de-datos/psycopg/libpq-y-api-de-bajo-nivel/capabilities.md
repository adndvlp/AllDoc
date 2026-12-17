---
titulo: capabilities
orden: 90
busqueda:
  - capabilities
  - Comprobar disponibilidad de pipeline
  - libpq y API de bajo nivel
plantilla: curso
---

## Explicación

El objeto `psycopg.capabilities` permite detectar características que dependen de la versión o implementación de libpq.

## Ejemplo [1] · Comprobar disponibilidad de pipeline

```python
print(psycopg.capabilities.has_pipeline())
```

Comprobar capacidades en vez de asumir que todos los entornos tienen las mismas.

### Resultado

`True` o `False` según libpq y la implementación instalada.

## Para recordar

Comprobar capacidades en vez de asumir que todos los entornos tienen las mismas.
