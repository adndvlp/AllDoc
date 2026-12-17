---
titulo: Excel a JSON
orden: 50
busqueda:
  - read_excel
  - xlsx a JSON
  - records
plantilla: curso
---

## Explicación

Lee una hoja con pandas y exporta sus filas con `to_json(orient="records")`. Los nulos y fechas requieren una política de conversión.

## Ejemplo [1] · Convertir una hoja de práctica

```python
import pandas as pd
p = carpeta / "entrada.xlsx"
pd.DataFrame(resumen).to_excel(p, index=False, engine="openpyxl")
df = pd.read_excel(p, engine="openpyxl")
s = df.to_json(orient="records", date_format="iso")
print(len(json.loads(s)))
```

El ejemplo crea su propia hoja de entrada. Ejecuta este ejemplo en un entorno con pandas y openpyxl.

### Resultado

`3`.

## Para recordar

Escoge explícitamente formato de fechas y columnas de salida.

## Nota

Requiere pandas y openpyxl.
