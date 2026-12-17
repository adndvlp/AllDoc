---
titulo: plt.subplots
orden: 40
busqueda:
  - subplots
  - fig ax
  - crear gráfica
plantilla: curso
---

## Explicación

`subplots()` crea una figura y uno o varios `Axes` en una sola operación.

## Ejemplo [1] · Crear una figura y su gráfica

```python probar
fig, ax = plt.subplots(figsize=(6, 3))
ax.plot(meses, ventas)
```

El objeto `ax` recibe las instrucciones de dibujo.

### Resultado

Una gráfica de ventas de seis meses.

## Para recordar

Con un solo panel, devuelve `(fig, ax)`.
