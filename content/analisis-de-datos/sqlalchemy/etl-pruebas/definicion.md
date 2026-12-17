---
titulo: ETL, calidad de datos y pruebas
orden: 10
busqueda:
  - Definición
  - Extraer pedidos y validar conteo
plantilla: curso
---

## Explicación

Un flujo ETL extrae datos, los transforma y los carga en un destino. SQLAlchemy gestiona conexiones, SQL y transacciones durante el proceso.

## Ejemplo [1] · Extraer pedidos y validar conteo

```python probar
import pandas as pd
df=pd.read_sql_query(select(pedidos).order_by(pedidos.c.id),engine)
print(len(df),df.id.is_unique,df.monto.notna().all())
```

Valida los datos antes de confirmar una carga.

### Resultado · Ver resultado

7 True True

## Para recordar

Valida los datos antes de confirmar una carga.
