---
titulo: Schema evolution y rescued data
orden: 50
busqueda:
  - schema evolution
  - rescued data
  - _rescued_data
  - bad records
plantilla: curso
---

## Explicación

Auto Loader puede detectar columnas nuevas y conservar datos que no encajan en el esquema en una columna de rescate, según opciones y formato.

## Ejemplo [1] · Revisar una ingesta con columnas inesperadas

1. En un flujo de prueba configura inferencia de esquema con schemaLocation y modo de evolución `rescue`.
2. Añade un archivo con una columna extra.
3. Inspecciona `_rescued_data` de la tabla.

### Resultado

El campo inesperado queda disponible para revisión, según las opciones configuradas.

## Para recordar

No confundas rescate de tipos con validación de negocio.

## Nota

El comportamiento depende del formato y modo; no reutilices el checkpoint del flujo anterior.
