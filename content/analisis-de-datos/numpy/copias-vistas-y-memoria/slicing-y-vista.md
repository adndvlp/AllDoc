---
titulo: Slicing y vista
orden: 20
busqueda:
  - Slicing y vista
  - modificar una selección compartida.
plantilla: curso
---

## Explicación

El slicing básico de un ndarray suele crear una vista; los cambios sobre la vista afectan los datos originales.

## Ejemplo [1] · Modificar una selección compartida

```python probar
a = importes.copy()
b = a[:2]
b[0] = 999
print(a)
```

Cambiar b[0] modifica también a[0], porque el slice comparte la memoria de a.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[999 250 150 400 300 200]
```

## Para recordar

Usa copy antes de modificar una selección que debe ser independiente.
