---
titulo: Idempotencia y upsert
orden: 30
busqueda:
  - Ingeniería de datos aplicada
  - Idempotencia y upsert
  - Reprocesar un lote
plantilla: curso
---

## Explicación

Una ejecución idempotente puede repetirse sin duplicar efectos; upsert inserta o actualiza por clave.

## Ejemplo [1] · Reprocesar un lote

1. Union de pedidos completos y el mismo lote; Sort por order_id y Unique por order_id en un caso de duplicados idénticos.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

8 filas únicas en vez de 16.

## Para recordar

Repetir append sin deduplicación no es idempotente.

## Nota

Si hay cambios de valor, define versión ganadora y utiliza estrategia de escritura compatible.
