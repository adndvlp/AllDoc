---
titulo: "Catalog federation: Hive Metastore y AWS Glue"
orden: 40
busqueda:
  - catalog federation
  - Hive Metastore
  - Glue
  - external metadata
plantilla: curso
---

## Explicación

Catalog federation permite integrar metadatos externos compatibles para acceder a sus tablas, con reglas de gobierno y soporte según origen.

## Ejemplo [1] · Consultar un catálogo externo existente

1. Registra una conexión de catálogo admitida con permisos adecuados.
2. Crea un foreign catalog.
3. Compara nombres de tablas y una lectura con el origen.

### Resultado

Los objetos compatibles son visibles sin migrar todos los archivos previamente.

## Para recordar

No confundas federar metadatos con enviar SQL a una base remota.
