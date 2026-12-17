---
titulo: rank min y dense
orden: 20
busqueda:
  - rank min y dense
  - comparar rank y dense_rank
  - pandas rankings
plantilla: curso
---

## Explicación

method='min' conserva puestos con saltos; dense numera niveles sin saltos.

## Ejemplo [1] · Comparar RANK y DENSE_RANK

```python probar
s = pd.Series([300,200,200,150])
pd.DataFrame({'monto':s,'rank':s.rank(method='min',ascending=False),'dense':s.rank(method='dense',ascending=False)})
```

ascending=False otorga rango 1 al mayor valor.

### Resultado · Ver resultado en pandas 2.2.3

```text
   monto  rank  dense
0    300   1.0    1.0
1    200   2.0    2.0
2    200   2.0    2.0
3    150   4.0    3.0
```

## Para recordar

ascending=False otorga rango 1 al mayor valor.
