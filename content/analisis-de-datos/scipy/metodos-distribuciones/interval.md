---
titulo: INTERVAL
orden: 80
busqueda:
  - interval
  - probabilidad
  - central
plantilla: curso
---

## Explicación

Devuelve el intervalo central de probabilidad de una distribución.

## Ejemplo [1] · Obtener intervalo central de importes

```python probar
print(np.round(stats.norm.interval(0.95, loc=100, scale=20), 2))
```

El modelo asigna 95% de probabilidad al intervalo.

### Resultado

```text
[ 60.8 139.2]
```

## Para recordar

No es automáticamente un intervalo de confianza para la media.
