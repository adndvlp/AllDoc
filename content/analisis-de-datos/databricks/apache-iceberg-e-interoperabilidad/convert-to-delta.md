---
titulo: CONVERT TO DELTA
orden: 50
busqueda:
  - convert to delta
  - migration
  - Parquet
  - Iceberg
plantilla: curso
---

## Explicación

CONVERT TO DELTA registra archivos o tablas de formatos compatibles como Delta sin necesitar una reescritura completa en casos admitidos.

## Ejemplo [1] · Convertir una copia Parquet

1. Escribe una copia Parquet de orders en una ruta exclusiva de laboratorio.
2. Ejecuta ``CONVERT TO DELTA parquet.`/ruta/de/prueba` `` con la ruta real.
3. Lee la ubicación con formato delta y cuenta filas.

### Resultado

8 filas y un log Delta en la ubicación convertida.

## Para recordar

No ejecutes la conversión sobre datos compartidos sin revisar efectos y requisitos.

## Nota

Requiere acceso a la ruta y compute compatible; la conversión de Iceberg tiene requisitos distintos.
