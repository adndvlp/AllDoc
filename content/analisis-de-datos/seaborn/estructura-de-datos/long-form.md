---
titulo: Long-form
orden: 20
busqueda:
  - Long-form
  - Comparar canales
plantilla: curso
---

## Explicación

En formato largo, cada fila es una observación y cada columna una variable.

## Ejemplo [1] · Comparar canales

```python probar
sns.lineplot(data=ventas, x="fecha", y="ingresos", hue="canal", errorbar=None)
```

El canal es una columna y no un conjunto de columnas independientes.

### Resultado

Una línea por canal con el ingreso medio diario.

## Para recordar

Es el formato más flexible para `x`, `y`, `hue`, `row` y `col`.
