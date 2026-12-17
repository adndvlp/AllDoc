---
titulo: set_xlim y set_ylim
orden: 20
busqueda:
  - xlim
  - ylim
  - rango
  - zoom
plantilla: curso
---

## Explicación

`set_xlim()` y `set_ylim()` fijan el intervalo visible de cada eje.

## Ejemplo [1] · Acercar un intervalo de ventas

```python probar
fig, ax = plt.subplots()
ax.plot(meses, ventas)
ax.set_xlim(1, 4)
ax.set_ylim(100, 220)
```

El eje categórico usa posiciones de 0 a 5.

### Resultado

Se ve el tramo de febrero a mayo en el rango vertical indicado.

## Para recordar

Los datos fuera del intervalo siguen existiendo, pero quedan recortados visualmente.
