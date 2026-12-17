---
titulo: put, putmask y copyto
orden: 60
busqueda:
  - put, putmask y copyto
  - aplicar ajustes puntuales.
plantilla: curso
---

## Explicación

put escribe por índices aplanados; putmask modifica posiciones verdaderas; copyto copia con una máscara opcional.

## Ejemplo [1] · Aplicar ajustes puntuales

```python probar
a = importes.copy()
np.put(a, [0], [99])
np.putmask(a, a < 150, 0)
np.copyto(a, 150, where=a == 0)
print(a)
```

putmask y copyto modifican el destino, no devuelven un array nuevo.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[150 250 150 400 300 200]
```

## Para recordar

putmask y copyto modifican el destino, no devuelven un array nuevo.
