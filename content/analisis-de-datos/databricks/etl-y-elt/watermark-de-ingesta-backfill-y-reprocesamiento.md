---
titulo: Watermark de ingesta, backfill y reprocesamiento
orden: 70
busqueda:
  - incremental watermark
  - backfill
  - rerun
  - recovery
plantilla: curso
---

## Explicación

Una marca de ingesta guarda el último avance confirmado. Un backfill recalcula periodos históricos de forma controlada.

## Ejemplo [1] · Reprocesar agosto sin afectar septiembre

1. Identifica el intervalo [2026-08-01, 2026-09-01).
2. Recalcula únicamente esos pedidos desde la fuente conservada.
3. Reemplaza el intervalo de destino mediante operación selectiva compatible.

### Resultado

Agosto queda actualizado sin añadir duplicados ni alterar septiembre.

## Para recordar

No avances la marca hasta confirmar la escritura.

## Nota

Una marca de ingesta no es el watermark de tiempo de evento de Spark.
