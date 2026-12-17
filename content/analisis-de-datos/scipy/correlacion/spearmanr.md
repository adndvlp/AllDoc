---
titulo: Spearman
orden: 30
busqueda:
  - spearmanr
  - rangos
  - monotona
plantilla: curso
---

## Explicación

Mide correlación de los rangos y detecta relaciones monótonas.

## Ejemplo [1] · Medir asociación por rangos

```python probar
r = stats.spearmanr(publicidad, ingresos)
print(round(r.statistic, 4))
```

Todos los rangos coinciden.

### Resultado

```text
1.0
```

## Para recordar

Una relación creciente no tiene que ser lineal.

## Nota

Para muestras pequeñas considera una prueba de permutación en lugar del p-value asintótico.
