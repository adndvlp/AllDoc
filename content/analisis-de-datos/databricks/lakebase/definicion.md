---
titulo: Lakebase
orden: 10
busqueda:
  - Lakebase
  - PostgreSQL
  - OLTP
  - OLAP
plantilla: curso
---

## Explicación

Lakebase ofrece PostgreSQL administrado para cargas operacionales OLTP integradas en Databricks. El lakehouse se orienta principalmente a análisis OLAP.

## Ejemplo [1] · Elegir almacenamiento para una aplicación

1. Usa Lakebase para registrar y actualizar pedidos individuales de una app.
2. Sincroniza datos necesarios para análisis en el lakehouse por un mecanismo compatible.
3. Consulta agregaciones en el entorno analítico.

### Resultado

La aplicación opera sobre transacciones y el equipo analítico consume datos preparados.

## Para recordar

No uses sintaxis Delta como si fuera PostgreSQL.
