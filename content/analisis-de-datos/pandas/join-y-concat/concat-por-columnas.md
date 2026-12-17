---
titulo: concat por columnas
orden: 40
busqueda:
  - concat por columnas
  - combinar dos series por etiqueta
  - pandas join y concat
plantilla: curso
---

## Explicación

concat con axis=1 alinea filas por índice y añade columnas.

## Ejemplo [1] · Combinar dos series por etiqueta

```python probar
pd.concat([pd.Series({'web':100},name='ventas'),pd.Series({'tienda':5,'web':2},name='pedidos')],axis=1)
```

No equivale a unir por posición si los índices difieren.

### Resultado · Ver resultado en pandas 2.2.3

```text
        ventas  pedidos
web      100.0        2
tienda     NaN        5
```

## Para recordar

No equivale a unir por posición si los índices difieren.
