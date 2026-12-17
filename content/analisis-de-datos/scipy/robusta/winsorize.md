---
titulo: Winsorización
orden: 80
busqueda:
  - mstats
  - winsorize
plantilla: curso
---

## Explicación

Sustituye los extremos por valores límite sin eliminar registros.

## Ejemplo [1] · Limitar importes extremos

```python probar
r = stats.mstats.winsorize(ventas, limits=(0.2, 0.2))
print(np.asarray(r))
```

Se conserva el número de observaciones.

### Resultado

```text
[120. 120. 120. 140. 140.]
```

## Para recordar

Recorta valores, no filas.
