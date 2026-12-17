---
titulo: Ufuncs y operaciones avanzadas
orden: 10
busqueda:
  - Ufuncs y operaciones avanzadas
  - calcular importes totales y acumulados
  - qué es y cómo se usa.
plantilla: curso
---

## Explicación

Una ufunc es una función universal con cálculo elemento a elemento, soporte de broadcasting y métodos de reducción cuando corresponde.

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

No toda función np es una ufunc; sus métodos y argumentos pueden diferir.
