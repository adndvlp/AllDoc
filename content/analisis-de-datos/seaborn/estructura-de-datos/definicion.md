---
titulo: Estructura de datos
orden: 10
busqueda:
  - Estructura de datos
  - Elegir columnas
plantilla: curso
---

## Explicación

Seaborn puede recibir DataFrames, vectores y otras estructuras; `data` identifica la fuente de los datos.

## Ejemplo [1] · Elegir columnas

```python probar
sns.scatterplot(data=ventas, x="pedidos", y="ingresos")
```

`x` e `y` seleccionan variables del DataFrame.

### Resultado

Un punto por observación de ventas.

## Para recordar

En un DataFrame, los nombres de columnas se pasan como cadenas.
