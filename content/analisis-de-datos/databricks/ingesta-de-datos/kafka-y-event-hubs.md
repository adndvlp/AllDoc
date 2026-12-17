---
titulo: Kafka y Event Hubs
orden: 70
busqueda:
  - Kafka
  - Event Hubs
  - offset
  - topic
  - readStream
plantilla: curso
---

## Explicación

Kafka es una fuente de eventos particionada; Event Hubs puede exponer un endpoint compatible con Kafka. Spark lee mensajes y conserva offsets en checkpoints.

## Ejemplo [1] · Inspeccionar eventos de prueba

1. Crea un topic de prueba con mensajes JSON de pedidos.
2. Configura una fuente Kafka de Structured Streaming con broker, topic y autenticación autorizados.
3. Convierte value a string y parsea JSON con un esquema.

### Resultado

Se obtienen columnas de negocio y metadatos de offsets.

## Para recordar

El offset identifica la posición en una partición, no el ID de negocio.

## Nota

Event Hubs requiere configuración SASL/TLS acorde con el proveedor.
