---
titulo: Snowpipe y streaming
orden: 10
busqueda:
  - Snowpipe y streaming
  - Definición
  - elegir ingesta de ventas
plantilla: curso
---

## Explicación

Snowpipe carga archivos de forma continua; Snowpipe Streaming ingiere filas directamente sin exigir archivos intermedios.

## Ejemplo [1] · Elegir ingesta de ventas

1. Un ERP deja CSV cada hora: usa COPY programado o Snowpipe si requiere automatización por eventos.
2. Una aplicación emite eventos individuales: evalúa Snowpipe Streaming.

### Resultado

Dos patrones distintos de ingesta, según latencia y origen.

## Para recordar

Elige carga masiva para lotes, Snowpipe para archivos frecuentes y streaming para eventos de baja latencia.
