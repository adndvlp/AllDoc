---
titulo: Marcas, etiquetas y formato numérico
orden: 10
busqueda:
  - ticks
  - locator
  - formatter
  - marcas
plantilla: curso
---

## Explicación

Las marcas (ticks) señalan posiciones de un eje y sus etiquetas muestran cómo leerlas. Los locators eligen posiciones; los formatters el texto.

## Ejemplo [1] · Marcar tres referencias

```python probar
fig, ax = plt.subplots()
ax.bar(regiones, ventas_region)
ax.set_yticks([0, 120, 240])
```

Se fijan las marcas del eje y.

### Resultado

Marcas en 0, 120 y 240.

## Para recordar

No confundas cambiar el texto con cambiar los valores de los datos.
