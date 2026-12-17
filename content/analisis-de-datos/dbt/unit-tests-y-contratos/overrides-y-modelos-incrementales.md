---
titulo: Overrides y modelos incrementales
orden: 30
busqueda:
  - Overrides y modelos incrementales
  - Simular ejecución completa (fragmento de un unit test incremental)
plantilla: curso
---

## Explicación

overrides permite simular macros o variables durante una prueba, por ejemplo is_incremental.

## Ejemplo [1] · Simular ejecución completa (fragmento de un unit test incremental)

```yaml
overrides:
  macros:
    is_incremental: false
```

En un unit test incremental se comprueban filas que se añadirían o actualizarían, no toda la tabla final.

### Resultado

El modelo usa su rama de carga completa en la prueba. Requiere definir given y expect para el modelo incremental.

## Para recordar

En un unit test incremental se comprueban filas que se añadirían o actualizarían, no toda la tabla final.
