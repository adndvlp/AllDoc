---
titulo: to_sql(), if_exists e index
orden: 60
busqueda:
  - to_sql(), if_exists e index
  - Guardar un resumen nuevo
plantilla: curso
---

## Explicación

to_sql() escribe DataFrames; append agrega, fail rechaza tablas existentes y replace elimina y recrea la tabla.

## Ejemplo [1] · Guardar un resumen nuevo

```python probar
import pandas as pd
df=pd.DataFrame({"pais":["MX","ES"],"ventas":[500,400]})
df.to_sql("resumen",engine,if_exists="fail",index=False)
ver(text("SELECT pais, ventas FROM resumen ORDER BY pais"))
```

index=False evita guardar un índice de Pandas innecesario; replace puede perder restricciones.

### Resultado · Ver resultado

```text
('pais', 'ventas')
[('ES', 400), ('MX', 500)]
```

## Para recordar

index=False evita guardar un índice de Pandas innecesario; replace puede perder restricciones.
