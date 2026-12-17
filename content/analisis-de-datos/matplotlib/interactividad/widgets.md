---
titulo: "Widgets: Slider y Button"
orden: 40
busqueda:
  - Slider
  - Button
  - on_changed
  - on_clicked
  - draw_idle
plantilla: curso
---

## Explicación

Los widgets crean controles dentro de la figura. Sus callbacks actualizan los objetos gráficos.

## Ejemplo [1] · Ajustar un multiplicador de ventas

```python
fig, ax = plt.subplots()
fig.subplots_adjust(bottom=.25)
linea, = ax.plot(meses,ventas)
ax.set_ylim(0,450)
control = Slider(fig.add_axes([.2,.1,.6,.04]),'Factor',.5,2,valinit=1)
def actualizar(v):
    linea.set_ydata(ventas*v)
    fig.canvas.draw_idle()
control.on_changed(actualizar)
```

El deslizador cambia los valores y solicita redibujar. Ejecuta este ejemplo en Python local o Jupyter con un backend interactivo.

### Resultado

Al moverlo a 2, la línea pasa a valores entre 240 y 420.

## Ejemplo [2] · Restablecer una gráfica con un botón

```python
fig, ax = plt.subplots()
fig.subplots_adjust(bottom=.25)
linea, = ax.plot(meses,metas)
boton = Button(fig.add_axes([.7,.08,.2,.08]),'Ventas')
def cambiar(event):
    linea.set_ydata(ventas)
    ax.relim()
    ax.autoscale_view()
    fig.canvas.draw_idle()
boton.on_clicked(cambiar)
```

El callback reemplaza la serie de metas por ventas. Ejecuta este ejemplo en Python local o Jupyter con un backend interactivo.

### Resultado

Al hacer clic, se muestra la serie de ventas reales.

## Para recordar

Conserva referencias a los widgets mientras estén en uso; requieren interacción compatible.
