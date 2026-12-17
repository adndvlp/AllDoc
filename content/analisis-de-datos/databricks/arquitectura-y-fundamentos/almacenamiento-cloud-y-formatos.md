---
titulo: Almacenamiento cloud y formatos
orden: 70
busqueda:
  - S3
  - ADLS
  - GCS
  - CSV
  - JSON
  - Parquet
  - Avro
  - Delta
plantilla: curso
---

## Explicación

S3, ADLS y GCS almacenan objetos. CSV y JSON suelen servir como intercambio; Parquet es columnar; Avro es un formato binario con esquema; Delta añade un log transaccional sobre archivos de datos.

## Ejemplo [1] · Elegir formato para consultas recurrentes

1. Conserva el archivo CSV de entrada en un volumen.
2. Lee el CSV con esquema explícito.
3. Persiste los pedidos como tabla Delta.

### Resultado

La fuente CSV sigue disponible y la tabla Delta permite consultas y cambios transaccionales.

## Para recordar

Formato de archivo y formato de tabla no son lo mismo.
