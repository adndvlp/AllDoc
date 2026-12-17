---
titulo: Scale out y multi-cluster
orden: 40
busqueda:
  - Scale out y multi-cluster
  - planificar carga concurrente
plantilla: curso
---

## Explicación

Un warehouse multi-cluster puede añadir clústeres para atender consultas concurrentes.

## Ejemplo [1] · Planificar carga concurrente

1. En un warehouse de prueba con edición compatible, fija MIN_CLUSTER_COUNT=1 y MAX_CLUSTER_COUNT=2.
2. Revisa el historial de carga en horas de concurrencia.
3. Devuelve el máximo a 1.

### Resultado

Se habilita capacidad adicional si la política de escalamiento lo requiere.

## Para recordar

Scale up mejora capacidad por clúster; scale out atiende concurrencia.

## Nota

Multi-cluster requiere edición compatible y puede consumir más créditos.
