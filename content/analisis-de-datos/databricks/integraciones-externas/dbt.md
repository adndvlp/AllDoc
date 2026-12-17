---
titulo: dbt
orden: 20
busqueda:
  - dbt
  - dbt-databricks
  - models
  - ref
  - tests
plantilla: curso
---

## Explicación

dbt transforma datos con modelos SQL, dependencias y pruebas. El adaptador de Databricks ejecuta modelos sobre compute compatible.

## Ejemplo [1] · Crear un modelo de pedidos completados

```sql
SELECT order_id,amount FROM {{ source('lab','orders') }} WHERE status='completed'
```

### Resultado

El modelo contiene 6 filas cuando dbt compila y ejecuta contra los datos compartidos.

## Para recordar

ref() define una dependencia entre modelos; no extrae datos del origen.

## Nota

Fragmento de modelo dbt, no SQL directo; declara la fuente lab.orders y configura el adaptador.
