---
titulo: Metric views y KPIs
orden: 40
busqueda:
  - metric views
  - measures
  - dimensions
  - semantic layer
  - KPI
plantilla: curso
---

## Explicación

Las metric views definen dimensiones y medidas reutilizables de manera gobernada. Un KPI mide un objetivo de negocio con reglas explícitas.

## Ejemplo [1] · Definir una medida reutilizable

1. En un esquema de laboratorio crea una metric view desde orders.
2. Define status como dimensión y SUM(amount) como medida de importe.
3. Consulta la medida agrupada por status en un entorno compatible.

### Resultado

Completed=950, cancelled=220, con una definición centralizada.

## Para recordar

No dupliques la definición de ventas netas en cada dashboard.

## Nota

Consulta la referencia de metric views para el YAML y la versión de especificación compatibles.
