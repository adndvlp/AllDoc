---
titulo: Excel y otros binarios
orden: 50
busqueda:
  - Excel
  - xlsx
  - BytesIO
plantilla: curso
---

## Explicación

Los archivos Excel pueden leerse con pd.read_excel(BytesIO(response.content)) tras comprobar el estado y formato.

## Ejemplo [1] · Reproducir una lectura de Excel en memoria

```python probar
from io import BytesIO
import pandas as pd
buf = BytesIO()
pd.DataFrame({"id": [101], "amount": [800]}).to_excel(buf, index=False, engine="openpyxl")
content = buf.getvalue()
print(pd.read_excel(BytesIO(content), engine="openpyxl")["amount"].iloc[0])
```

El cuerpo debe ser un archivo Excel válido; no basta un Content-Type declarado.

### Resultado

800\. Se simulan los bytes descargados; requiere openpyxl.

## Para recordar

El cuerpo debe ser un archivo Excel válido; no basta un Content-Type declarado.
