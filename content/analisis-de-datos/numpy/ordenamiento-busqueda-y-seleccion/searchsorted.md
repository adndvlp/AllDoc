---
titulo: searchsorted
orden: 70
busqueda:
  - searchsorted
  - ubicar un importe en una escala ordenada.
plantilla: curso
---

## Explicación

Devuelve posiciones donde insertar valores manteniendo el orden de un array ya ordenado.

## Ejemplo [1] · Ubicar un importe en una escala ordenada

```python probar
a = np.array([100, 200, 200, 400])
print(np.searchsorted(a, [200, 350]))
print(np.searchsorted(a, 200, side='right'))
```

side='left' elige antes de iguales y side='right' después de iguales.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[1 3]
3
```

## Para recordar

side='left' elige antes de iguales y side='right' después de iguales.
