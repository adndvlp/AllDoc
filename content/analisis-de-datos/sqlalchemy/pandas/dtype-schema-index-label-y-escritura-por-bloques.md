---
titulo: dtype, schema, index_label y escritura por bloques
orden: 70
busqueda:
  - dtype, schema, index_label y escritura por bloques
  - Escribir con tipos explícitos
plantilla: curso
---

## Explicación

dtype asigna tipos SQL; schema elige esquema; index_label nombra el índice si se guarda; chunksize limita lotes. method="multi" reúne filas en INSERT cuando el motor lo admite.

## Ejemplo [1] · Escribir con tipos explícitos

```python probar
import pandas as pd
df=pd.DataFrame({"codigo":["A","B"],"total":[10,20]})
df.to_sql("carga",engine,index=False,dtype={"codigo":String(10),"total":Integer},chunksize=1,method="multi")
print([(c["name"],str(c["type"])) for c in inspect(engine).get_columns("carga")])
```

Ajusta el tamaño del lote a los límites del driver.

### Resultado · Ver resultado

[('codigo', 'VARCHAR(10)'), ('total', 'INTEGER')]

## Para recordar

Ajusta el tamaño del lote a los límites del driver.
