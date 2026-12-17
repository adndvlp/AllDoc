---
titulo: Series
orden: 20
busqueda:
  - series
  - crear una serie de ventas
  - pandas series y dataframe
plantilla: curso
---

## Explicación

Construye una columna de valores con un índice opcional.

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

El índice etiqueta cada valor.
