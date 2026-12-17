---
titulo: INFER_SCHEMA y Schema Evolution
orden: 50
busqueda:
  - INFER_SCHEMA y Schema Evolution
  - inferir columnas de parquet
plantilla: curso
---

## Explicación

INFER_SCHEMA detecta columnas y tipos de archivos compatibles; Schema Evolution permite incorporar ciertos cambios de estructura en cargas configuradas.

## Ejemplo [1] · Inferir columnas de Parquet

1. Sube un archivo Parquet de prueba con columnas id y amount a un stage.
2. Crea DEMO_PARQUET como formato PARQUET.
3. Ejecuta SELECT * FROM TABLE(INFER_SCHEMA(LOCATION=>'@DEMO_STAGE/ejemplo.parquet',FILE_FORMAT=>'DEMO_PARQUET'));
4. Para evolución, configura ENABLE_SCHEMA_EVOLUTION y MATCH_BY_COLUMN_NAME según los requisitos oficiales.

### Resultado

Metadatos de id y amount con sus tipos inferidos; la tabla no cambia al ejecutar INFER_SCHEMA.

## Para recordar

Revisa tipos inferidos y privilegios antes de permitir evolución automática.

## Nota

El archivo Parquet no forma parte del CSV compartido.
