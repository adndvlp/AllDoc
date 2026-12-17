---
titulo: rank first y average
orden: 30
busqueda:
  - rank first y average
  - comparar reglas de empate
  - pandas rankings
plantilla: curso
---

## Explicación

first resuelve empates por orden de aparición; average promedia los puestos empatados.

## Ejemplo [1] · Comparar reglas de empate

```python probar
s = pd.Series([300,200,200,150])
pd.DataFrame({'monto':s,'first':s.rank(method='first',ascending=False),'average':s.rank(method='average',ascending=False)})
```

Ordena antes para garantizar un desempate reproducible.

### Resultado · Ver resultado en pandas 2.2.3

```text
   monto  first  average
0    300    1.0      1.0
1    200    2.0      2.5
2    200    3.0      2.5
3    150    4.0      4.0
```

## Para recordar

Ordena antes para garantizar un desempate reproducible.
