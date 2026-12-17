---
titulo: Estadística descriptiva
orden: 10
busqueda:
  - describe
  - media
  - varianza
  - resumen
plantilla: curso
---

## Explicación

Resume el centro, la dispersión y la forma de los datos. SciPy complementa las operaciones básicas de NumPy.

## Ejemplo [1] · Resumir importes de pedidos

```python probar
r = stats.describe(ventas)
print(r.nobs, r.minmax, r.mean)
```

El resultado incluye tamaño, mínimo, máximo y media.

### Resultado

```text
5 (np.float64(100.0), np.float64(220.0)) 140.0
```

## Para recordar

Describe primero los datos antes de inferir.
