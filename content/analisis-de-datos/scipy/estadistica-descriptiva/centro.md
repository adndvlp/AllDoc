---
titulo: Media, mediana y moda
orden: 20
busqueda:
  - mean
  - median
  - mode
plantilla: curso
---

## Explicación

La media usa todos los valores; la mediana es el centro ordenado y la moda el valor más frecuente.

## Ejemplo [1] · Comparar medidas de centro

```python probar
print(np.mean(ventas), np.median(ventas))
r = stats.mode(ventas)
print(r.mode, r.count)
```

mode devuelve también la frecuencia de la moda.

### Resultado

```text
140.0 120.0
120.0 2
```

## Para recordar

La mediana resiste mejor valores extremos.

## Nota

Si hay empate, mode devuelve una sola moda.
