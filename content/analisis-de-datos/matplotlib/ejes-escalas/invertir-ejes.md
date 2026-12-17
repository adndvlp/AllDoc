---
titulo: Invertir ejes
orden: 60
busqueda:
  - invert_xaxis
  - invert_yaxis
  - invertir
plantilla: curso
---

## Explicación

`invert_xaxis()` e `invert_yaxis()` invierten el sentido del eje sin reordenar las observaciones.

## Ejemplo [1] · Invertir el orden horizontal

```python probar
fig, ax = plt.subplots()
ax.plot(meses, ventas)
ax.invert_xaxis()
```

El eje x cambia de dirección.

### Resultado

Junio a la izquierda y enero a la derecha.

## Ejemplo [2] · Mostrar la primera categoría arriba

```python probar
fig, ax = plt.subplots()
ax.barh(regiones, ventas_region)
ax.invert_yaxis()
```

La primera posición pasa al borde superior.

### Resultado

Norte arriba y Sur abajo.

## Para recordar

No equivale a ordenar los datos antes de dibujar.
