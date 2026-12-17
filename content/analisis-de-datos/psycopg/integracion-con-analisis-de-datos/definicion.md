---
titulo: Integración con análisis de datos
orden: 10
busqueda:
  - Definición
  - Construir un DataFrame con el resumen SQL
  - Integración con análisis de datos
plantilla: curso
---

## Explicación

Psycopg puede recuperar datos para pandas, NumPy, exportaciones y procesos ETL. La conexión y las transacciones se siguen gestionando en el controlador o en SQLAlchemy.

## Ejemplo [1] · Construir un DataFrame con el resumen SQL

```python
import pandas as pd
cur.execute("SELECT estado, COUNT(*) AS total FROM pedidos GROUP BY estado ORDER BY estado")
df = pd.DataFrame(cur.fetchall(), columns=[c.name for c in cur.description])
print(df)
```

Extraer solo las columnas y filas necesarias.

### Resultado

Dos filas: `cancelled, 1` y `completed, 4`; columnas `estado`, `total`.

## Para recordar

Extraer solo las columnas y filas necesarias.

## Nota

Requiere pandas instalado; no se debe pasar un objeto Psycopg directamente a read_sql como si estuviera soportado universalmente por pandas.
