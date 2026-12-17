---
titulo: Output modes y triggers
orden: 30
busqueda:
  - append
  - update
  - complete
  - availableNow
  - processingTime
plantilla: curso
---

## Explicación

Append emite nuevas filas finales, update emite resultados modificados y complete emite todo el resultado agregado. Los triggers controlan cuándo se procesa.

## Ejemplo [1] · Elegir modo para un contador de eventos

1. Configura una agregación streaming por estado.
2. Si el destino soporta update, observa las filas cuyos conteos cambian.
3. Usa append solo cuando las reglas de la consulta permitan resultados finales.

### Resultado

El modo define qué filas se escriben en cada avance; no cambia el significado del contador.

## Para recordar

No todos los destinos ni consultas admiten todos los modos.
