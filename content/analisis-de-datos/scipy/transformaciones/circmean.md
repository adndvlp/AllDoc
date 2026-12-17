---
titulo: Media circular
orden: 70
busqueda:
  - circmean
  - horas
  - circular
plantilla: curso
---

## Explicación

Promedia valores que se repiten cíclicamente, como horas o ángulos.

## Ejemplo [1] · Promediar horas de actividad

```python probar
h = stats.circmean([23, 1], high=24, low=0)
print(round(h % 24, 6) % 24)
```

Se utiliza un ciclo de 24 horas.

### Resultado

```text
0.0
```

## Para recordar

23:00 y 01:00 están cerca de medianoche.
