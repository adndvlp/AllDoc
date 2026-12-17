---
titulo: Iceberg, External Volumes y catálogo
orden: 60
busqueda:
  - Iceberg, External Volumes y catálogo
  - registrar un dataset abierto
plantilla: curso
---

## Explicación

Iceberg es un formato abierto de tablas; un external volume autoriza almacenamiento de nube y una catalog integration conecta catálogos compatibles cuando procede.

## Ejemplo [1] · Registrar un dataset abierto

1. Configura un external volume con permisos restringidos sobre el bucket de prueba.
2. Selecciona catálogo Snowflake o una integración externa compatible.
3. Crea la Iceberg table con la configuración de catálogo y ubicación.
4. Consulta sus filas y comprueba el catálogo/metadatos.

### Resultado

La tabla expone el dataset Iceberg y conserva su formato abierto; los datos dependen del bucket.

## Para recordar

Distingue catálogo administrado por Snowflake de catálogo externo.

## Nota

No se puede reproducir sin almacenamiento y catálogo autorizados.
