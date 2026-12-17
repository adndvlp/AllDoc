---
titulo: dtype, dtype_backend y coerce_float
orden: 40
busqueda:
  - dtype, dtype_backend y coerce_float
  - Leer valores con tipo nullable
plantilla: curso
---

## Explicación

dtype convierte tipos del DataFrame; dtype_backend elige representación nullable o pyarrow; coerce_float puede convertir Decimal a float.

## Ejemplo [1] · Leer valores con tipo nullable

```python probar
import pandas as pd
df=pd.read_sql_query(select(clientes.c.id,clientes.c.pais).order_by(clientes.c.id),engine,dtype_backend="numpy_nullable")
print(df.dtypes.astype(str).to_dict())
print(df.pais.isna().sum())
```

No pierdas precisión monetaria por una conversión inadvertida.

### Resultado · Ver resultado

```text
{'id': 'Int64', 'pais': 'string'}
1
```

## Para recordar

No pierdas precisión monetaria por una conversión inadvertida.

## Nota

dtype_backend requiere Pandas 2.0+; pyarrow requiere instalar pyarrow.
