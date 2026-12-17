---
titulo: Power Query y ETL
orden: 10
busqueda:
  - qué es Power Query
  - ETL
  - para qué sirve
plantilla: curso
---

## Explicación

Power Query obtiene y transforma datos antes de cargarlos. ETL significa extraer, transformar y cargar.

## Ejemplo [1] · Preparar pedidos para un reporte

1. Abre una copia de Pedidos en el editor
2. Filtra estado a completado
3. Conserva id e importe

La salida solo incluye las columnas y filas que necesita el reporte.

### Resultado

5 filas: (101,100), (102,200), (104,150), (105,150), (107,300).

## Para recordar

La consulta describe cómo preparar datos, no modifica automáticamente el origen.
