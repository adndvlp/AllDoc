---
titulo: fontsize y fontweight
orden: 50
busqueda:
  - fontsize
  - fontweight
  - bold
  - tamaño de letra
plantilla: curso
---

## Explicación

`fontsize` controla el tamaño del texto; `fontweight` controla su grosor.

## Ejemplo [1] · Destacar el título

```python probar
fig, ax = plt.subplots()
ax.plot(meses, ventas)
ax.set_title('Ventas', fontsize=15, fontweight='bold')
ax.set_ylabel('Miles de MXN', fontsize=10)
```

El título es más grande y está en negrita.

### Resultado

Un título de 15 puntos y una etiqueta de 10 puntos.

## Para recordar

Da mayor jerarquía al título que a las etiquetas secundarias.
