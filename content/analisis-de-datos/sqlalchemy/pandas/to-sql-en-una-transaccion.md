---
titulo: to_sql() en una transacción
orden: 80
busqueda:
  - to_sql() en una transacción
  - Agregar una fila y verificar
plantilla: curso
---

## Explicación

Al pasar una Connection que ya está en una transacción, Pandas no la confirma por su cuenta.

## Ejemplo [1] · Agregar una fila y verificar

```python probar
import pandas as pd
with engine.begin() as conn:
    pd.DataFrame({"id":[4],"nombre":["Mesa"],"categoria":["Hogar"],"precio":[400]}).to_sql("productos",conn,if_exists="append",index=False)
valor(select(func.count()).select_from(productos))
```

Usa engine.begin() si varias escrituras deben confirmarse juntas.

### Resultado · Ver resultado

4

## Para recordar

Usa engine.begin() si varias escrituras deben confirmarse juntas.
