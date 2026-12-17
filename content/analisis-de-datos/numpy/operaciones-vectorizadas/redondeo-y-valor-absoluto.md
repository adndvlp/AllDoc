---
titulo: Redondeo y valor absoluto
orden: 40
busqueda:
  - Redondeo y valor absoluto
  - redondear ajustes positivos y negativos.
plantilla: curso
---

## Explicación

round, floor, ceil, trunc y abs transforman valores numéricos.

## Ejemplo [1] · Redondear ajustes positivos y negativos

```python probar
a = np.array([2.5, 3.5, -2.7])
print(np.round(a))
print(np.floor(a))
print(np.ceil(a))
print(np.trunc(a))
print(np.abs(a))
```

floor baja al entero, ceil sube y trunc corta hacia cero; round usa empate al par para mitades exactas.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[ 2.  4. -3.]
[ 2.  3. -3.]
[ 3.  4. -2.]
[ 2.  3. -2.]
[2.5 3.5 2.7]
```

## Para recordar

floor baja al entero, ceil sube y trunc corta hacia cero; round usa empate al par para mitades exactas.
