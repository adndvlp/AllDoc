---
titulo: Health checks y heartbeats
orden: 20
busqueda:
  - Health checks y heartbeats
  - Observabilidad y diagnóstico
  - Consultar salud local
plantilla: curso
---

## Explicación

Los heartbeats indican actividad de componentes y tareas; health checks detectan problemas de conectividad o actividad.

## Ejemplo [1] · Consultar salud local

```bash
curl -fsS http://localhost:8080/api/v2/monitor/health
```

Inspecciona los campos, no solo el código HTTP.

### Resultado

JSON con estado de componentes según despliegue y configuración.

## Para recordar

Un HTTP 200 por sí solo no garantiza que todos los componentes estén saludables.
