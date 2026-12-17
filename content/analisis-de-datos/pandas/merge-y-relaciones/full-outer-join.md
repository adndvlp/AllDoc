---
titulo: FULL OUTER JOIN
orden: 110
busqueda:
  - full outer join
  - comparar catálogos de dos fuentes
  - pandas merge y relaciones
plantilla: curso
---

## Explicación

how='outer' conserva claves de ambos lados y rellena faltantes.

## Ejemplo [1] · Comparar catálogos de dos fuentes

```python probar
a = pd.DataFrame({'id':[1,2],'precio':[10,20]})
b = pd.DataFrame({'id':[2,3],'stock':[5,8]})
a.merge(b,on='id',how='outer',indicator=True)
```

No elimina claves exclusivas de un origen.

### Resultado · Ver resultado en pandas 2.2.3

```text
   id  precio  stock      _merge
0   1    10.0    NaN   left_only
1   2    20.0    5.0        both
2   3     NaN    8.0  right_only
```

## Para recordar

No elimina claves exclusivas de un origen.
