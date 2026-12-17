---
titulo: min, max y ptp
orden: 40
busqueda:
  - min, max y ptp
  - medir extremos de importes.
plantilla: curso
---

## Explicación

min y max devuelven extremos; ptp calcula máximo menos mínimo.

## Ejemplo [1] · Medir extremos de importes

```python probar
print(np.min(importes), np.max(importes), np.ptp(importes))
```

ptp es amplitud, no varianza ni desviación estándar.

### Resultado · Ver resultado en NumPy 2.3.5

```text
100 400 300
```

## Para recordar

ptp es amplitud, no varianza ni desviación estándar.
