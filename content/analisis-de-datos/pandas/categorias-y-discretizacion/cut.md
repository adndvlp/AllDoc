---
titulo: cut
orden: 30
busqueda:
  - cut
  - clasificar montos en intervalos
  - pandas categorías y discretización
plantilla: curso
---

## Explicación

Divide valores según intervalos o límites definidos.

## Ejemplo [1] · Clasificar montos en intervalos

```python probar
pd.cut(pedidos['monto'],bins=[0,100,200,300],labels=['bajo','medio','alto'],include_lowest=True)
```

right controla el extremo derecho incluido.

### Resultado · Ver resultado en pandas 2.2.3

```text
0     bajo
1    medio
2    medio
3    medio
4     bajo
5     alto
6    medio
Categories (3, object): ['bajo' < 'medio' < 'alto']
```

## Para recordar

right controla el extremo derecho incluido.
