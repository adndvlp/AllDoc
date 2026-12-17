---
titulo: Títulos, etiquetas y leyendas
orden: 10
busqueda:
  - título
  - etiquetas
  - leyenda
  - title
  - label
plantilla: curso
---

## Explicación

Los títulos explican qué se muestra; las etiquetas indican variables y unidades; las leyendas identifican series.

## Ejemplo [1] · Identificar una gráfica de ventas

```python probar
fig, ax = plt.subplots()
ax.plot(meses, ventas, label='Ventas reales')
ax.set_title('Ventas del semestre')
ax.set_xlabel('Mes')
ax.set_ylabel('Ventas (miles de MXN)')
ax.legend()
```

El título y las etiquetas dan contexto a los datos.

### Resultado

Una línea con título, dos etiquetas de ejes y leyenda.

## Para recordar

Una gráfica debe poder interpretarse sin leer su código.
