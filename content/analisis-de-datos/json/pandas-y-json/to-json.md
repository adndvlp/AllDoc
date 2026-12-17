---
titulo: df.to_json() y orient
orden: 60
busqueda:
  - to_json
  - records
  - split
  - exportar
plantilla: curso
---

## Explicación

`DataFrame.to_json` genera texto o escribe un archivo. `orient` controla la estructura: `records` produce un arreglo de filas; otras orientaciones, como `split`, guardan información separada de columnas e índice.

## Ejemplo [1] · Exportar filas

```python probar
import pandas as pd
df = pd.DataFrame(resumen)
s = df.to_json(orient="records", force_ascii=False)
print(json.loads(s)[0])
```

El primer registro contiene los dos campos de la tabla.

### Resultado

`{'id': 101, 'monto': 120.5}`.

## Para recordar

Usa `orient="records"` para una lista de objetos; no conserva el índice por defecto en esa orientación.

## Nota

`force_ascii` en pandas cumple una función similar a `ensure_ascii` en json; para fechas puede usarse `date_format="iso"`.
