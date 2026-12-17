---
titulo: Cerrar la sesión
orden: 40
busqueda:
  - Cerrar la sesión
  - finalizar una aplicación
  - spark session
plantilla: curso
---

## Explicación

`stop()` libera la sesión y, en Spark clásico, detiene el contexto subyacente.

## Ejemplo [1] · Finalizar una aplicación

```python
spark.stop()
```

### Resultado

La sesión deja de poder ejecutar consultas; vuelve a ejecutar la preparación para continuar.

## Para recordar

No ejecutes stop antes de terminar las demás fichas.

## Nota

Ejecutar únicamente al terminar el trabajo.
