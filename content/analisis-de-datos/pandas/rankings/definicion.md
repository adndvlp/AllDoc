---
titulo: Rankings
orden: 10
busqueda:
  - rankings
  - qué es rankings
  - cómo usar rankings en pandas
plantilla: curso
---

## Explicación

rank asigna posiciones numéricas a valores con distintas reglas para empates.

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

Orden y método de empate son decisiones separadas.
