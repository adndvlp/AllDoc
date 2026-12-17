---
titulo: Fechas y series temporales
orden: 10
busqueda:
  - datetime
  - fechas
  - series temporales
  - matplotlib.dates
plantilla: curso
---

## Explicación

Matplotlib admite fechas reales y las convierte internamente a coordenadas temporales. Esto permite representar intervalos de tiempo con sus distancias correctas.

## Ejemplo [1] · Dibujar ventas con fechas reales

```python probar
fig, ax = plt.subplots()
ax.plot(fechas,ventas,marker='o')
fig.autofmt_xdate()
```

Las fechas proceden del dataset compartido.

### Resultado

Seis puntos entre enero y junio de 2026, con etiquetas temporales.

## Para recordar

Convierte textos a fechas y ordena cronológicamente antes de dibujar.
