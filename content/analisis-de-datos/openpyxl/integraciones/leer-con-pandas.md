---
titulo: Leer Excel con pandas
orden: 60
busqueda:
  - read_excel
  - pandas
  - engine
  - NaN
plantilla: curso
---

## Explicación

read_excel importa una hoja como DataFrame para análisis tabular.

## Ejemplo [1] · Analizar el archivo con pandas

```python probar
import pandas as pd
df = pd.read_excel('ventas_base.xlsx',sheet_name='Ventas',engine='openpyxl')
print(df.shape,int(df['Unidades'].sum()))
```

### Resultado

(5, 7) 13.

## Para recordar

pandas no es un editor completo de estilos y objetos Excel; None puede convertirse a NaN.

## Nota

Requiere instalar la biblioteca externa que se importa en el ejemplo.
