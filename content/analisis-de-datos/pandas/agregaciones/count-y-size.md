---
titulo: count y size
orden: 20
busqueda:
  - count y size
  - comparar conteos de país
  - pandas agregaciones
plantilla: curso
---

## Explicación

count cuenta valores no nulos; size cuenta elementos incluidos los nulos.

## Ejemplo [1] · Comparar conteos de país

```python probar
clientes['pais'].count(), clientes['pais'].size
```

Equivalen a COUNT(columna) y COUNT(*) en una Series.

### Resultado · Ver resultado en pandas 2.2.3

```text
(4, 5)
```

## Para recordar

Equivalen a COUNT(columna) y COUNT(*) en una Series.
