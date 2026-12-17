---
titulo: Ranking de datos
orden: 90
busqueda:
  - rankdata
  - average
  - dense
  - min
  - ordinal
plantilla: curso
---

## Explicación

Asigna posiciones a valores ordenados con una regla de empates.

## Ejemplo [1] · Comparar rangos promedio y densos

```python probar
print(stats.rankdata(ventas, method='average'))
print(stats.rankdata(ventas, method='dense'))
```

Los dos importes 120 reciben la misma posición con estas reglas.

### Resultado

```text
[1.  2.5 2.5 4.  5. ]
[1. 2. 2. 3. 4.]
```

## Para recordar

method controla qué ocurre con empates.
