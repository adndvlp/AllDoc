---
titulo: Transformación de respuestas
orden: 10
busqueda:
  - pandas
  - DataFrame
  - JSON
  - ETL
plantilla: curso
---

## Explicación

Los datos de una respuesta deben convertirse y validarse antes del análisis. pandas permite construir tablas a partir de registros JSON o archivos.

## Ejemplo [1] · Obtener una tabla de pedidos

```python probar
import pandas as pd
r = requests.get(BASE + "/orders", params={"limit": 10}, timeout=5)
r.raise_for_status()
df = pd.DataFrame(r.json()["data"])
print(df.shape)
```

Verifica el estado y la estructura antes de transformar.

### Resultado

(4, 5).

## Para recordar

Verifica el estado y la estructura antes de transformar.
