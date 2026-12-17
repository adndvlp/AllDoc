---
titulo: AdaptersMap y alcance
orden: 20
busqueda:
  - AdaptersMap y alcance
  - Comparar mapas de adaptación
  - Adaptación personalizada
plantilla: curso
---

## Explicación

`AdaptersMap` contiene asociaciones entre tipos Python, formatos y tipos PostgreSQL. Los contextos nuevos heredan configuración de su origen.

## Ejemplo [1] · Comparar mapas de adaptación

```python
with conn.cursor() as otro:
    print(otro.adapters is conn.adapters)
```

Un cambio global puede afectar todas las conexiones creadas después.

### Resultado

`False`; el cursor tiene su propio contexto que hereda las asociaciones de la conexión.

## Para recordar

Un cambio global puede afectar todas las conexiones creadas después.
