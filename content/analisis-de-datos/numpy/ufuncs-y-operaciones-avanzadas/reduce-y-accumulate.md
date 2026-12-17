---
titulo: reduce y accumulate
orden: 20
busqueda:
  - reduce y accumulate
  - calcular importes totales y acumulados.
plantilla: curso
---

## Explicación

reduce combina valores de un eje hasta un resultado; accumulate conserva los resultados parciales.

## Ejemplo [1] · Calcular importes totales y acumulados

```python probar
print(np.add.reduce(importes))
print(np.add.accumulate(importes))
```

reduce entrega un único total; accumulate mantiene un valor parcial por cada posición.

### Resultado · Ver resultado en NumPy 2.3.5

```text
1400
[ 100  350  500  900 1200 1400]
```

## Para recordar

add.reduce equivale a una suma; add.accumulate a una suma acumulada.
