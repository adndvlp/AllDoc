---
titulo: Lakeflow Spark Declarative Pipelines
orden: 10
busqueda:
  - Lakeflow
  - DLT
  - SDP
  - declarative pipeline
plantilla: curso
---

## Explicación

Lakeflow Spark Declarative Pipelines (antes Delta Live Tables) define datasets y flujos en SQL o Python. El servicio construye las dependencias y ejecuta las actualizaciones.

## Ejemplo [1] · Crear una materialized view en un pipeline

```sql
CREATE OR REFRESH MATERIALIZED VIEW lab_pipeline_totals AS
SELECT customer_id,SUM(amount) AS total FROM <catalogo>.alldoc_lab.orders WHERE status='completed' GROUP BY customer_id;
```

### Resultado

Cuatro filas de totales (300,450,100,100).

## Para recordar

Describe qué tablas producir, no una secuencia manual de writes.

## Nota

Código de archivo SQL de un pipeline configurado con catálogo y esquema de destino; sustituye \<catalogo>.
