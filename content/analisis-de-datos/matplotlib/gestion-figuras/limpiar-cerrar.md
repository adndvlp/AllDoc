---
titulo: cla, clf y close
orden: 30
busqueda:
  - cla
  - clf
  - close
  - limpiar gráfica
plantilla: curso
---

## Explicación

`cla()` limpia los ejes activos; `clf()` limpia la figura activa; `close()` deja de gestionarla desde pyplot.

## Ejemplo [1] · Limpiar un panel y después la figura

```python probar
fig, ax = plt.subplots()
ax.plot(meses,ventas)
plt.cla()
print(len(ax.lines))
plt.clf()
print(len(fig.axes))
plt.close(fig)
```

Primero se borran las líneas y luego los ejes de la figura.

### Resultado

Salida `0` y `0`; la figura se cierra.

## Para recordar

Limpiar conserva el contenedor correspondiente; cerrar elimina su registro en pyplot.
