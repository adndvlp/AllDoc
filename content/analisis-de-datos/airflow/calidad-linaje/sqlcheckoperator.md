---
titulo: SQLCheckOperator
orden: 30
busqueda:
  - SQLCheckOperator
  - Calidad de datos y linaje
  - Comprobar ventas no negativas
plantilla: curso
---

## Explicación

Ejecuta una consulta que devuelve valores evaluables como verdaderos; un resultado falso hace fallar la comprobación.

## Ejemplo [1] · Comprobar ventas no negativas

```python
from airflow.providers.common.sql.operators.sql import SQLCheckOperator
SQLCheckOperator(task_id="calidad_sql", conn_id="ventas_pg", sql="SELECT COUNT(*) = 0 FROM orders WHERE amount < 0")
```

Requiere PostgreSQL con tabla orders; carga antes el dataset en ese motor.

### Resultado

Success si no existen importes negativos.

## Para recordar

Especifica una condición de calidad, no una consulta de visualización.
