---
titulo: Pipes y AUTO_INGEST
orden: 20
busqueda:
  - Pipes y AUTO_INGEST
  - definir un pipe sin activar notificaciones
plantilla: curso
---

## Explicación

Un pipe define un COPY; AUTO_INGEST permite dispararlo con notificaciones cloud configuradas.

## Ejemplo [1] · Definir un pipe sin activar notificaciones

```sql
CREATE OR REPLACE TABLE DEMO_PIPE_TARGET LIKE ORDERS;
CREATE OR REPLACE PIPE DEMO_PIPE AS COPY INTO DEMO_PIPE_TARGET FROM @DEMO_STAGE FILE_FORMAT=(FORMAT_NAME=DEMO_CSV) PATTERN='.*ventas[.]csv';
SHOW PIPES LIKE 'DEMO_PIPE';
```

### Resultado

Pipe registrado; no presupone que los archivos se cargaron automáticamente.

## Para recordar

Las notificaciones requieren configuración en el proveedor; no basta crear el objeto.

## Nota

Requiere stage y formato. No activar notificaciones en un entorno no autorizado.
