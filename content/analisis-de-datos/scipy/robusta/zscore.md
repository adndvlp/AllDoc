---
titulo: Puntuación Z
orden: 50
busqueda:
  - zscore
  - estandarizar
plantilla: curso
---

## Explicación

Expresa cuántas desviaciones estándar separan un dato de la media.

## Ejemplo [1] · Estandarizar importes

```python probar
print(np.round(stats.zscore(ventas), 3))
```

El promedio de los Z es cero; su desviación con ddof=0 es uno.

### Resultado

```text
[-0.953 -0.477 -0.477  0.     1.907]
```

## Para recordar

Z positivo está por encima de la media.
