---
titulo: digitize
orden: 70
busqueda:
  - digitize
  - asignar segmentos de importe.
plantilla: curso
---

## Explicación

Devuelve el índice del intervalo al que pertenece cada valor.

## Ejemplo [1] · Asignar segmentos de importe

```python probar
print(np.digitize(importes, bins=[150, 300]))
```

Con right=False y bordes crecientes, usa bordes izquierdos incluidos; puede devolver 0 o len(bins).

### Resultado · Ver resultado en NumPy 2.3.5

```text
[0 1 1 2 2 1]
```

## Para recordar

Con right=False y bordes crecientes, usa bordes izquierdos incluidos; puede devolver 0 o len(bins).
