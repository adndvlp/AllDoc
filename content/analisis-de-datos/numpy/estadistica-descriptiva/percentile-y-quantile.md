---
titulo: percentile y quantile
orden: 40
busqueda:
  - percentile y quantile
  - obtener cuartiles y percentil 90.
plantilla: curso
---

## Explicación

percentile expresa el punto de corte de 0 a 100 y quantile de 0 a 1. method controla la interpolación.

## Ejemplo [1] · Obtener cuartiles y percentil 90

```python probar
print(np.percentile(importes, [25, 50, 75, 90]))
print(np.quantile(importes, [0.25, 0.5, 0.75]))
```

El percentil 50 equivale a la mediana con el método lineal por defecto.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[162.5 225.  287.5 350. ]
[162.5 225.  287.5]
```

## Para recordar

El percentil 50 equivale a la mediana con el método lineal por defecto.
