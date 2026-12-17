---
titulo: Snapshots, manifests y evolución de Iceberg
orden: 20
busqueda:
  - snapshot
  - manifest
  - metadata
  - schema evolution
  - partition evolution
plantilla: curso
---

## Explicación

Iceberg usa snapshots y manifests para describir archivos y estados de la tabla. Schema evolution y partition evolution permiten cambios compatibles sin reinterpretar archivos anteriores de forma incorrecta.

## Ejemplo [1] · Revisar metadatos de una tabla Iceberg

1. Crea o registra una tabla Iceberg de prueba compatible.
2. Inserta datos y revisa el historial disponible.
3. Añade una columna compatible e inspecciona las filas anteriores.

### Resultado

Se observa una nueva versión del estado; las filas antiguas tienen el campo nuevo ausente o NULL según esquema.

## Para recordar

La evolución de esquema no significa que todos los clientes soporten todas las características.
