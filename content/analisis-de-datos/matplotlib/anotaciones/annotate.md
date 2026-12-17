---
titulo: annotate
orden: 30
busqueda:
  - annotate
  - xy
  - xytext
  - arrowprops
plantilla: curso
---

## Explicación

`annotate()` conecta un texto con una coordenada concreta, opcionalmente mediante una flecha.

## Ejemplo [1] · Destacar el máximo

```python probar
fig, ax = plt.subplots()
ax.plot(meses,ventas,marker='o')
ax.annotate('Máximo',xy=(5,210),xytext=(3.5,220),arrowprops={'arrowstyle':'->'})
```

La flecha apunta a junio.

### Resultado

Una anotación Máximo sobre el último punto.

## Para recordar

`xy` apunta al dato y `xytext` ubica la etiqueta.
