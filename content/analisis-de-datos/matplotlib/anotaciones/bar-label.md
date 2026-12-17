---
titulo: bar_label
orden: 40
busqueda:
  - bar_label
  - valores encima de barras
plantilla: curso
---

## Explicación

`bar_label()` añade etiquetas numéricas a las barras de un `BarContainer`.

## Ejemplo [1] · Mostrar el valor sobre cada barra

```python probar
fig, ax = plt.subplots()
b = ax.bar(regiones,ventas_region)
ax.bar_label(b,padding=3)
ax.set_ylim(0,280)
```

El espacio superior evita que se recorten etiquetas.

### Resultado

Etiquetas 240, 180 y 120 sobre las barras.

## Para recordar

Guarda el resultado de `bar()` o `barh()` para pasarlo a `bar_label()`.
