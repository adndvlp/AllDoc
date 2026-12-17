---
titulo: bins
orden: 20
busqueda:
  - bins
  - intervalos
  - histograma
plantilla: curso
---

## Explicación

`bins` puede ser una cantidad de intervalos, sus bordes o un método automático.

## Ejemplo [1] · Contar pedidos en dos rangos

```python probar
fig, ax = plt.subplots()
n, bordes, _ = ax.hist(importes, bins=[0, 100, 150])
print(n)
```

El último intervalo incluye su extremo derecho.

### Resultado

Salida `[7. 2.]` y dos barras.

## Para recordar

Cambiar los intervalos puede cambiar la percepción de la distribución.
