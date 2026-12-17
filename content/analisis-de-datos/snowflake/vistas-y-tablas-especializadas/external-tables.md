---
titulo: External Tables
orden: 40
busqueda:
  - External Tables
  - consultar archivos parquet externos
plantilla: curso
---

## Explicación

Una external table expone archivos externos mediante metadatos, sin cargar las filas a una tabla estándar de Snowflake.

## Ejemplo [1] · Consultar archivos Parquet externos

1. Configura un external stage autorizado con archivos Parquet.
2. Crea una external table con LOCATION apuntando a ese stage y formato PARQUET.
3. Refresca sus metadatos cuando corresponda y consulta SELECT COUNT(*) FROM la tabla creada.

### Resultado

Conteo de filas de los archivos registrados, según el dataset externo.

## Para recordar

El almacenamiento fuente permanece fuera de Snowflake; comprueba refresco de metadatos.

## Nota

Necesita bucket y permisos externos; no hay archivos de nube en el laboratorio local.
