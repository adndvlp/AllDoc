---
titulo: Histogramas y distribuciones
orden: 10
busqueda:
  - hist
  - histograma
  - distribución
  - frecuencia
plantilla: curso
---

## Explicación

`hist()` divide valores numéricos en intervalos y muestra su frecuencia o densidad.

## Ejemplo [1] · Distribuir importes de pedidos

```python probar
fig, ax = plt.subplots()
ax.hist(importes, bins=[0, 50, 100, 150])
```

Los bordes definen tres intervalos.

### Resultado

Frecuencias 3, 4 y 2 en los tres intervalos.

## Para recordar

Las barras representan intervalos, no categorías independientes.
