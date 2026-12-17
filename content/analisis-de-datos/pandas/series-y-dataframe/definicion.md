---
titulo: Series y DataFrame
orden: 10
busqueda:
  - series y dataframe
  - qué es series y dataframe
  - cómo usar series y dataframe en pandas
plantilla: curso
---

## Explicación

Una Series contiene valores en una dimensión con etiquetas; un DataFrame organiza columnas y filas con índices.

## Ejemplo [1] · Crear una serie de ventas

```python probar
pd.Series([100, 200], index=['web', 'tienda'], name='ventas')
```

El índice etiqueta cada valor.

### Resultado · Ver resultado en pandas 2.2.3

```text
web       100
tienda    200
```

## Para recordar

Series = una dimensión; DataFrame = tabla.
