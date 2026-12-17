---
titulo: Categorical
orden: 20
busqueda:
  - categorical
  - ordenar prioridades
  - pandas categorías y discretización
plantilla: curso
---

## Explicación

Representa categorías finitas que pueden tener un orden explícito.

## Ejemplo [1] · Ordenar prioridades

```python probar
s = pd.Series(pd.Categorical(['alta','baja','media'],categories=['baja','media','alta'],ordered=True))
s.sort_values()
```

El orden puede diferir del alfabético.

### Resultado · Ver resultado en pandas 2.2.3

```text
1     baja
2    media
0     alta
Categories (3, object): ['baja' < 'media' < 'alta']
```

## Para recordar

El orden puede diferir del alfabético.
