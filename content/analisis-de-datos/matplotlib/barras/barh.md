---
titulo: Barras horizontales
orden: 20
busqueda:
  - barh
  - barras horizontales
  - ranking
plantilla: curso
---

## Explicación

`barh()` usa categorías en y y magnitudes en x; ayuda cuando hay etiquetas largas.

## Ejemplo [1] · Mostrar regiones de mayor a menor

```python probar
fig, ax = plt.subplots()
ax.barh(regiones, ventas_region)
ax.invert_yaxis()
```

Las regiones ya están ordenadas por ventas descendentes.

### Resultado

Norte arriba, Centro en medio y Sur abajo.

## Para recordar

Ordena los datos y, si quieres el mayor arriba, invierte el eje y.
