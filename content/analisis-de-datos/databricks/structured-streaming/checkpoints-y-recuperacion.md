---
titulo: Checkpoints y recuperación
orden: 60
busqueda:
  - checkpointLocation
  - recovery
  - offsets
  - restart
plantilla: curso
---

## Explicación

Un checkpoint conserva offsets, progreso y estado necesarios para reiniciar una consulta compatible. No se comparte entre consultas distintas.

## Ejemplo [1] · Reiniciar una ingesta de prueba

1. Ejecuta el flujo `lab_stream` hasta terminar.
2. Vuelve a ejecutarlo con la misma ruta de checkpoint y destino.
3. Comprueba el conteo si no agregaste archivos.

### Resultado

El conteo sigue en 8; se recupera el progreso anterior.

## Para recordar

Cambios incompatibles de fuente o estado pueden exigir una migración.
