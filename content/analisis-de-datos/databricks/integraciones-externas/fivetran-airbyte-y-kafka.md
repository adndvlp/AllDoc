---
titulo: Fivetran, Airbyte y Kafka
orden: 40
busqueda:
  - Fivetran
  - Airbyte
  - Kafka
  - data ingestion
plantilla: curso
---

## Explicación

Fivetran y Airbyte aportan conectores de ingesta; Kafka transporta eventos. Evalúa capacidades de CDC, latencia, costo y recuperación.

## Ejemplo [1] · Replicar una tabla de origen

1. Configura un conector de prueba hacia un destino autorizado.
2. Ejecuta una carga inicial.
3. Modifica una fila de origen y verifica la propagación.

### Resultado

La copia refleja el cambio según el modo y frecuencia de sincronización.

## Para recordar

Un conector puede replicar datos sin aplicar reglas de negocio.
