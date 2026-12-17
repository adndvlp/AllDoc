---
titulo: Criterios de visualización analítica
orden: 10
busqueda:
  - elegir gráfica
  - pregunta de negocio
  - interpretación
plantilla: curso
---

## Explicación

La elección de gráfica depende de la pregunta de negocio y del tipo de variable, no solo de la estética.

## Ejemplo [1] · Comparar regiones sin distorsionar magnitudes

```python probar
fig, ax = plt.subplots()
ax.bar(regiones,ventas_region)
ax.set_ylim(0,260)
ax.set_ylabel('Ventas (miles de MXN)')
```

La escala empieza en cero y tiene una unidad explícita.

### Resultado

Tres barras proporcionales a sus valores.

## Para recordar

Líneas para tendencias, barras para categorías, histogramas para distribuciones y scatter para relaciones.
