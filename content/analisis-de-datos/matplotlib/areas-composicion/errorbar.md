---
titulo: errorbar
orden: 50
busqueda:
  - errorbar
  - yerr
  - xerr
  - capsize
  - intervalo
plantilla: curso
---

## Explicación

`errorbar()` dibuja valores con barras de incertidumbre o variabilidad proporcionadas por el usuario.

## Ejemplo [1] · Mostrar estimaciones con incertidumbre

```python probar
fig, ax = plt.subplots()
ax.errorbar(meses, ventas, yerr=10, fmt='o', capsize=4)
```

`yerr=10` indica una amplitud de 10 en ambos sentidos.

### Resultado

Seis puntos con barras verticales de ±10.

## Para recordar

Matplotlib no calcula por sí solo el intervalo estadístico.
