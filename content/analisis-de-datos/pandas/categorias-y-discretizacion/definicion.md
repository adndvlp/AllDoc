---
titulo: Categorías y discretización
orden: 10
busqueda:
  - categorías y discretización
  - qué es categorías y discretización
  - cómo usar categorías y discretización en pandas
plantilla: curso
---

## Explicación

Los tipos categóricos representan etiquetas; discretizar convierte números en intervalos.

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

Define categorías y límites según el significado del dato.
