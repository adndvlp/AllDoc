---
titulo: Barras apiladas
orden: 40
busqueda:
  - stacked bar
  - bottom
  - apiladas
plantilla: curso
---

## Explicación

`bottom` indica dónde empieza cada barra vertical; permite sumar componentes de una categoría.

## Ejemplo [1] · Separar ventas por canal

```python probar
fig, ax = plt.subplots()
ax.bar(regiones, online, label='Online')
ax.bar(regiones, tienda, bottom=online, label='Tienda')
ax.legend()
```

La segunda serie comienza encima de la primera.

### Resultado

Tres barras con alturas totales 240, 180 y 120.

## Para recordar

La altura total es la suma de los componentes, no el valor de la última serie.
