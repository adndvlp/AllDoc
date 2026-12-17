---
titulo: Introducción y entorno
orden: 10
busqueda:
  - Introducción y entorno
  - Dibujar ventas frente a inversión
plantilla: curso
---

## Explicación

Seaborn es una biblioteca de visualización estadística de Python que utiliza Matplotlib y se integra con pandas.

## Ejemplo [1] · Dibujar ventas frente a inversión

```python probar
sns.scatterplot(data=ventas, x="inversion", y="ingresos")
```

Cada fila se representa mediante un punto. La gráfica se muestra en Resultado.

### Resultado

Un diagrama de dispersión de inversión e ingresos.

## Para recordar

Seaborn transforma datos en gráficos; Matplotlib permite ajustar el resultado.
