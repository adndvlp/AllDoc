---
titulo: Aritmética básica
orden: 20
busqueda:
  - Aritmética básica
  - calcular importes, diferencias y descuentos.
plantilla: curso
---

## Explicación

\+, -, *, /, //, %, ** calculan sobre cada elemento; add, subtract, multiply y divide ofrecen las mismas operaciones básicas.

## Ejemplo [1] · Calcular importes, diferencias y descuentos

```python probar
print(unidades * precios)
print(np.add(unidades, 1))
print(np.subtract(precios, 5))
print(np.divide(precios, 2))
print(unidades // 3, unidades % 3, unidades ** 2)
print(np.multiply(unidades, precios))
```

\* multiplica elementos; @ multiplica matrices.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[100 100 300]
[3 6 4]
[45 15 95]
[25. 10. 50.]
[0 1 1] [2 2 0] [ 4 25  9]
[100 100 300]
```

## Para recordar

\* multiplica elementos; @ multiplica matrices.
