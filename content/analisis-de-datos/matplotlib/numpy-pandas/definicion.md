---
titulo: Integración con NumPy y pandas
orden: 10
busqueda:
  - numpy
  - pandas
  - DataFrame
  - Series
  - plot
plantilla: curso
---

## Explicación

Matplotlib recibe arrays de NumPy y datos de pandas. Los métodos de pandas pueden crear gráficas de Matplotlib directamente.

## Ejemplo [1] · Dibujar una columna del DataFrame

```python probar
fig, ax = plt.subplots()
ax.plot(df['mes'],df['ventas'])
```

Cada fila del DataFrame aporta un punto.

### Resultado

La línea de las seis ventas mensuales.

## Para recordar

Prepara los datos primero; visualiza después.
