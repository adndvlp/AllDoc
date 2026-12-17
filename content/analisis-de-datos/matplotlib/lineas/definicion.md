---
titulo: Gráficas de líneas
orden: 10
busqueda:
  - plot
  - línea
  - tendencia
  - evolución
plantilla: curso
---

## Explicación

`plot()` conecta puntos en el orden recibido. Se usa para tendencias o secuencias ordenadas.

## Ejemplo [1] · Mostrar las ventas mensuales

```python probar
fig, ax = plt.subplots()
ax.plot(meses, ventas)
```

El eje x sigue el orden de los meses.

### Resultado

Una línea con valores 120, 150, 130, 180, 160 y 210.

## Para recordar

Ordena primero los datos cuando el eje represente tiempo.
