---
titulo: flatten y ravel
orden: 50
busqueda:
  - flatten y ravel
  - aplanar ventas.
plantilla: curso
---

## Explicación

Ambas producen un array 1D. flatten siempre copia; ravel intenta usar una vista.

## Ejemplo [1] · Aplanar ventas

```python probar
print(ventas.flatten())
print(np.shares_memory(ventas, ventas.ravel()))
```

Si necesitas independencia de memoria, usa flatten o copy.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[100 150 200 250 150 200 250 350 200 200 200 150]
True
```

## Para recordar

Si necesitas independencia de memoria, usa flatten o copy.
