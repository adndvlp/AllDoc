---
titulo: Data Lake, Data Warehouse y Lakehouse
orden: 20
busqueda:
  - data lake
  - warehouse
  - lakehouse
  - OLAP
plantilla: curso
---

## Explicación

Un lake almacena archivos de diversos formatos; un warehouse organiza datos para análisis SQL. Un lakehouse combina acceso a archivos con capacidades de tablas, transacciones y análisis.

## Ejemplo [1] · Elegir una arquitectura para ventas

1. Conserva archivos de pedidos recibidos en almacenamiento de objetos.
2. Registra una tabla Delta depurada.
3. Consulta la tabla desde SQL.

### Resultado

Los archivos originales se conservan y la tabla analítica puede consultarse sin exportarla a otro warehouse.

## Para recordar

Lakehouse no significa simplemente guardar CSV.
