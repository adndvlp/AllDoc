---
titulo: merge_ordered
orden: 50
busqueda:
  - merge_ordered
  - unir ventas y metas por fecha
  - pandas join y concat
plantilla: curso
---

## Explicación

Combina datos ordenados, especialmente series con claves temporales.

## Ejemplo [1] · Unir ventas y metas por fecha

```python probar
a = pd.DataFrame({'dia':[1,3],'ventas':[100,300]})
b = pd.DataFrame({'dia':[2,3],'meta':[150,250]})
pd.merge_ordered(a,b,on='dia')
```

fill_method='ffill' puede propagar valores anteriores; úsalo con sentido de negocio.

### Resultado · Ver resultado en pandas 2.2.3

```text
   dia  ventas   meta
0    1   100.0    NaN
1    2     NaN  150.0
2    3   300.0  250.0
```

## Para recordar

fill_method='ffill' puede propagar valores anteriores; úsalo con sentido de negocio.
