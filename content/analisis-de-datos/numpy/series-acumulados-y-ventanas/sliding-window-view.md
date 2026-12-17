---
titulo: sliding_window_view
orden: 70
busqueda:
  - sliding_window_view
  - observar ventanas de tres meses y sus medias.
plantilla: curso
---

## Explicación

Crea vistas de todas las ventanas consecutivas de tamaño fijo.

## Ejemplo [1] · Observar ventanas de tres meses y sus medias

```python probar
from numpy.lib.stride_tricks import sliding_window_view
w = sliding_window_view(serie, 3)
print(w)
print(w.mean(axis=1).round(2))
```

Las ventanas solapadas comparten memoria; la vista es de solo lectura por defecto.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[[100 120 110]
 [120 110 160]
 [110 160 140]
 [160 140 200]]
[110.   130.   136.67 166.67]
```

## Para recordar

Las ventanas solapadas comparten memoria; la vista es de solo lectura por defecto.
