---
titulo: Watermarks y datos tardíos
orden: 40
busqueda:
  - Watermarks y datos tardíos
  - Ingeniería de pipelines
  - Diseñar recuperación de una carga incremental
plantilla: curso
---

## Explicación

Un watermark registra hasta qué punto se confirmó el procesamiento; datos tardíos pueden aparecer por detrás de ese punto.

## Ejemplo [1] · Diseñar recuperación de una carga incremental

1. Lee el último updated_at confirmado.
2. Extrae desde un día antes del watermark.
3. Haz upsert usando order_id y conserva la versión más reciente.
4. Confirma el nuevo watermark tras la carga.

Este procedimiento requiere una fuente con updated_at y destino con clave única; el CSV base solo tiene order_date.

### Resultado

Un pedido corregido dentro del solapamiento se actualiza sin duplicarse.

## Para recordar

Avanza el watermark después de confirmar la carga; permite solapamiento y deduplicación.
