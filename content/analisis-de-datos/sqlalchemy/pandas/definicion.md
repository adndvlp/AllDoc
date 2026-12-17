---
titulo: Pandas y SQLAlchemy
orden: 10
busqueda:
  - Definición
  - Leer pedidos completados en un DataFrame
plantilla: curso
---

## Explicación

Pandas puede leer SQL y escribir DataFrames mediante un Engine o Connection. Es una integración de dos bibliotecas, no una API de SQLAlchemy.

## Ejemplo [1] · Leer pedidos completados en un DataFrame

```python probar
import pandas as pd
df=pd.read_sql_query(select(pedidos.c.id,pedidos.c.monto).where(pedidos.c.estado=="completed").order_by(pedidos.c.id),engine)
print(df.to_string(index=False))
```

Filtra y agrega en SQL cuando evite transportar datos innecesarios.

### Resultado · Ver resultado

```text
id  monto
101    100
102    200
103    200
105    300
106    100
```

## Para recordar

Filtra y agrega en SQL cuando evite transportar datos innecesarios.
