---
titulo: margins y autoscale
orden: 70
busqueda:
  - margins
  - autoscale
  - márgenes
  - autoscaling
plantilla: curso
---

## Explicación

`margins()` ajusta el espacio adicional alrededor de los datos; `autoscale()` permite recuperar límites automáticos.

## Ejemplo [1] · Dar espacio vertical

```python probar
fig, ax = plt.subplots()
ax.plot([1,2,3], [10,20,30])
ax.margins(y=.2)
print(ax.get_ylim())
```

El rango de y es 20 y el margen a cada lado es 4.

### Resultado

Límites verticales `(6.0, 34.0)` aproximadamente.

## Ejemplo [2] · Recuperar límites automáticos

```python probar
fig, ax = plt.subplots()
ax.plot([1,2,3], [10,20,30])
ax.set_ylim(0,100)
ax.autoscale(enable=True, axis='y')
```

Se vuelve a activar el ajuste de límites del eje y.

### Resultado

El eje se ajusta cerca de 10 a 30.

## Para recordar

Los márgenes son fracciones del rango de los datos.
