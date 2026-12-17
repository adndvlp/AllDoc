---
titulo: PercentFormatter
orden: 80
busqueda:
  - porcentaje
  - PercentFormatter
  - xmax
plantilla: curso
---

## Explicación

`PercentFormatter` convierte valores numéricos a etiquetas porcentuales usando `xmax` como equivalente al 100 %.

## Ejemplo [1] · Formatear tasas de conversión

```python probar
fig, ax = plt.subplots()
ax.plot(meses, conversion)
ax.yaxis.set_major_formatter(ticker.PercentFormatter(xmax=1, decimals=0))
```

Un valor de 0.12 se muestra como 12 %.

### Resultado

Marcas del eje y en porcentaje.

## Para recordar

Usa `xmax=1` para proporciones; `xmax=100` para valores de 0 a 100.
