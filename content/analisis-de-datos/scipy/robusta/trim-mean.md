---
titulo: Media recortada
orden: 70
busqueda:
  - trim_mean
  - recortar
plantilla: curso
---

## Explicación

Elimina una proporción de cada extremo antes de calcular la media.

## Ejemplo [1] · Reducir influencia de extremos

```python probar
print(stats.trim_mean(ventas, 0.2))
```

Con cinco datos, elimina el menor y el mayor.

### Resultado

```text
126.66666666666667
```

## Para recordar

0.2 recorta el 20% de cada cola.
