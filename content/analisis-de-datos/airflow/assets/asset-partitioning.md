---
titulo: Asset partitioning
orden: 70
busqueda:
  - Asset partitioning
  - Assets y dependencias entre DAGs
  - Consultar una carga particionada
plantilla: curso
---

## Explicación

Permite representar unidades concretas de datos, como días, dentro de un asset en versiones que lo soportan.

## Ejemplo [1] · Consultar una carga particionada

1. En una versión con soporte de asset partitions, define una partición diaria según su guía.
2. Publica una actualización de una fecha.
3. Inspecciona los eventos y el run consumidor.

Concepto posterior a la base 3.1.7; consulta documentación 3.4 y su disponibilidad.

### Resultado

El consumidor puede identificar la partición afectada según la configuración.

## Para recordar

Una partición de asset no es lo mismo que una instancia mapeada de tarea.
