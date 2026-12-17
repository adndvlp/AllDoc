---
titulo: Monitoreo y alertas
orden: 90
busqueda:
  - Monitoreo y alertas
  - Diseñar una alerta
plantilla: curso
---

## Explicación

Registrar estado, duración, volumen y frescura permite detectar fallos o degradación.

## Ejemplo [1] · Diseñar una alerta

```text
Si dbt build falla → registrar nodo y error → avisar a responsable → corregir → retry
```

Registrar estado, duración, volumen y frescura permite detectar fallos o degradación.

### Resultado

El incidente queda asociado a una ejecución y un recurso; requiere sistema de alertas configurado.

## Para recordar

Un build exitoso no demuestra que todos los KPI sean correctos.
