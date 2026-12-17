---
titulo: Eventos y callbacks
orden: 30
busqueda:
  - mpl_connect
  - button_press_event
  - callback
  - mpl_disconnect
plantilla: curso
---

## Explicación

`mpl_connect()` vincula un evento a una función que se ejecuta cuando ocurre.

## Ejemplo [1] · Responder a un clic en la gráfica

```python
fig, ax = plt.subplots()
ax.plot(meses,ventas)
def al_clic(event):
    if event.inaxes is ax:
        print(event.xdata,event.ydata)
cid = fig.canvas.mpl_connect('button_press_event',al_clic)
```

`cid` permite desconectar luego el callback con `mpl_disconnect(cid)`. Ejecuta este ejemplo en Python local o Jupyter con un backend interactivo.

### Resultado

Con un backend interactivo, un clic dentro del panel imprime sus coordenadas.

## Para recordar

Comprueba `event.inaxes` antes de usar coordenadas de datos.
