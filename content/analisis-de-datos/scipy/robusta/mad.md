---
titulo: Desviación absoluta mediana
orden: 60
busqueda:
  - median_abs_deviation
  - mad
plantilla: curso
---

## Explicación

MAD es la mediana de las distancias absolutas a la mediana.

## Ejemplo [1] · Medir dispersión robusta

```python probar
print(stats.median_abs_deviation(ventas))
```

No utiliza distancias cuadráticas a la media.

### Resultado

```text
20.0
```

## Para recordar

MAD resiste valores extremos.
