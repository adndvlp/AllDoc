---
titulo: Data lineage y OpenLineage
orden: 40
busqueda:
  - Data lineage y OpenLineage
  - Calidad de datos y linaje
  - Observar linaje de una carga SQL
plantilla: curso
---

## Explicación

El linaje registra relaciones entre entradas, procesos y salidas; OpenLineage ofrece un estándar para emitir eventos.

## Ejemplo [1] · Observar linaje de una carga SQL

1. Instala el provider openlineage compatible.
2. Configura el transporte a un backend de linaje de prueba.
3. Ejecuta un operator SQL con soporte de extracción de linaje.
4. Inspecciona eventos de job, run e inputs/outputs.

Requiere backend real; la cobertura depende del operator.

### Resultado

El backend recibe los eventos y puede mostrar relaciones de datos si el extractor las obtiene.

## Para recordar

El grafo de tareas no sustituye el linaje de datasets.
