---
titulo: Series temporales
orden: 10
busqueda:
  - series temporales
  - qué es series temporales
  - cómo usar series temporales en pandas
plantilla: curso
---

## Explicación

Un índice temporal permite seleccionar y agregar observaciones por periodos y frecuencias.

## Ejemplo [1] · Generar cuatro fechas diarias

```python probar
pd.date_range('2026-02-01',periods=4,freq='D').strftime('%Y-%m-%d').tolist()
```

Una frecuencia diaria se expresa con D.

### Resultado · Ver resultado en pandas 2.2.3

```text
['2026-02-01', '2026-02-02', '2026-02-03', '2026-02-04']
```

## Para recordar

Ordena fechas y define la frecuencia del análisis.
