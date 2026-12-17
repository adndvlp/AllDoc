---
titulo: add_subplot y add_axes
orden: 60
busqueda:
  - add_axes
  - add_subplot
  - inset
  - posición
plantilla: curso
---

## Explicación

`add_subplot()` ubica ejes en una rejilla; `add_axes()` permite colocar ejes por coordenadas relativas a la figura.

## Ejemplo [1] · Añadir una gráfica pequeña

```python probar
fig = plt.figure()
ax = fig.add_subplot(111)
ax.plot(meses,ventas)
mini = fig.add_axes([.58,.23,.22,.25])
mini.bar(['A','B'],[3,5])
```

El segundo panel se coloca en una región explícita del lienzo.

### Resultado

Una línea y una gráfica de barras pequeña superpuesta.

## Para recordar

En `add_axes`, los cuatro valores son izquierda, abajo, ancho y alto como fracciones de la figura.
