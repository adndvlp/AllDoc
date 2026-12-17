---
titulo: pd.read_json()
orden: 20
busqueda:
  - read_json
  - importar JSON
  - orient
plantilla: curso
---

## Explicación

`pd.read_json` importa documentos JSON según la orientación de sus datos. Para arreglos de registros planos usa `orient="records"`.

## Ejemplo [1] · Leer registros de una cadena

```python probar
import pandas as pd
from io import StringIO
df = pd.read_json(StringIO(json.dumps(resumen)), orient="records")
print(list(df.columns), len(df))
```

StringIO presenta el texto como archivo legible.

### Resultado

`['id', 'monto'] 3`.

## Para recordar

Usa una ruta de archivo o `StringIO` para texto literal.
