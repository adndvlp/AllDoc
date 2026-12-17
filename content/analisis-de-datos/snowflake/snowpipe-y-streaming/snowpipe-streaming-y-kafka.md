---
titulo: Snowpipe Streaming y Kafka
orden: 30
busqueda:
  - Snowpipe Streaming y Kafka
  - validar un lote de eventos
plantilla: curso
---

## Explicación

Streaming ingiere filas con SDK/API compatibles; el conector Kafka facilita enviar eventos de topics a Snowflake.

## Ejemplo [1] · Validar un lote de eventos

1. En un entorno de pruebas configura el SDK o conector Kafka autorizado y una tabla destino.
2. Envía dos eventos con IDs de negocio conocidos.
3. Comprueba los IDs en el destino y revisa el offset/estado de ingestión.

### Resultado

Los dos eventos aparecen según la semántica de entrega configurada; el retraso es variable.

## Para recordar

Configura offsets, errores, esquema y garantías de entrega según el cliente.

## Nota

Requiere cliente, autenticación e infraestructura externa.
