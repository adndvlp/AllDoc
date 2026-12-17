---
titulo: set_aspect y set_box_aspect
orden: 80
busqueda:
  - aspect
  - box_aspect
  - proporción
plantilla: curso
---

## Explicación

`set_aspect()` controla la relación entre unidades x e y; `set_box_aspect()` controla la altura/anchura física del panel.

## Ejemplo [1] · Dibujar unidades con la misma escala

```python probar
fig, ax = plt.subplots()
ax.plot([0,1,1,0,0], [0,0,1,1,0])
ax.set_aspect('equal')
```

Una unidad horizontal mide lo mismo que una vertical.

### Resultado

Un cuadrado sin deformación.

## Ejemplo [2] · Crear un panel cuadrado

```python probar
fig, ax = plt.subplots()
ax.plot(meses, ventas)
ax.set_box_aspect(1)
```

La forma física del panel es cuadrada.

### Resultado

Un área de dibujo cuadrada, con escalas de datos independientes.

## Para recordar

Una unidad por eje y un panel cuadrado son conceptos distintos.
