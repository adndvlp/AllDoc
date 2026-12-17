---
titulo: DatetimeIndex y date_range
orden: 20
busqueda:
  - datetimeindex y date_range
  - generar cuatro fechas diarias
  - pandas series temporales
plantilla: curso
---

## Explicación

date_range genera fechas con frecuencia definida; DatetimeIndex etiqueta observaciones temporales.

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

Una frecuencia diaria se expresa con D.
