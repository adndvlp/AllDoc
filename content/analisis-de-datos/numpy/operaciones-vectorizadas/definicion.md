---
titulo: Operaciones vectorizadas
orden: 10
busqueda:
  - Operaciones vectorizadas
  - calcular importes, diferencias y descuentos
  - qué es y cómo se usa.
plantilla: curso
---

## Explicación

NumPy aplica operaciones a arrays completos mediante funciones universales y operadores. Evita ciclos Python cuando la operación se puede expresar sobre los elementos.

## Ejemplo [1] · Calcular importes, diferencias y descuentos

```python probar
print(unidades * precios)
print(np.add(unidades, 1))
print(np.subtract(precios, 5))
print(np.divide(precios, 2))
print(unidades // 3, unidades % 3, unidades ** 2)
print(np.multiply(unidades, precios))
```

Por defecto las operaciones aritméticas son elemento a elemento.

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

Por defecto las operaciones aritméticas son elemento a elemento.
