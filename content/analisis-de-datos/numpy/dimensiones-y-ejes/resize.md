---
titulo: resize
orden: 80
busqueda:
  - resize
  - comparar dos formas de ampliar un array.
plantilla: curso
---

## Explicación

np.resize crea una forma nueva repitiendo datos si es necesario; el método ndarray.resize cambia el propio array y rellena con ceros al ampliar.

## Ejemplo [1] · Comparar dos formas de ampliar un array

```python probar
a = np.array([1, 2, 3])
print(np.resize(a, 5))
a.resize(5, refcheck=False)
print(a)
```

resize no es reshape; evita repetir datos accidentalmente. Aquí se omite la comprobación de referencias porque a es un array recién creado sin vistas ni alias.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[1 2 3 1 2]
[1 2 3 0 0]
```

## Para recordar

resize no es reshape; evita repetir datos accidentalmente.
