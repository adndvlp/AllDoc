---
titulo: Intervalo percentil
orden: 50
busqueda:
  - Intervalo percentil
  - Mostrar el intervalo central
plantilla: curso
---

## Explicación

`errorbar=("pi", 90)` muestra el intervalo central de los datos entre percentiles 5 y 95.

## Ejemplo [1] · Mostrar el intervalo central

```python probar
sns.pointplot(data=ventas, x="canal", y="ingresos", errorbar=("pi", 90))
```

El nivel controla la proporción central de los valores.

### Resultado

Puntos con intervalos percentiles.

## Para recordar

Describe dispersión de observaciones, no confianza en la media.
