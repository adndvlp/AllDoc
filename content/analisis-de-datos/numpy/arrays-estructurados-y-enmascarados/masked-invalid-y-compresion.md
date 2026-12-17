---
titulo: masked_invalid y compresión
orden: 50
busqueda:
  - masked_invalid y compresión
  - recuperar valores finitos.
plantilla: curso
---

## Explicación

masked_invalid enmascara NaN e infinitos. compressed devuelve un array 1D de los elementos no enmascarados.

## Ejemplo [1] · Recuperar valores finitos

```python probar
a = np.ma.masked_invalid(invalidos)
print(a.compressed())
print(a.mask)
```

compressed descarta la estructura original; conserva la máscara si necesitas posiciones.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[100. 300.]
[False  True  True  True False]
```

## Para recordar

compressed descarta la estructura original; conserva la máscara si necesitas posiciones.
