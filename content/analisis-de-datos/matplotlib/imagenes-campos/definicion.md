---
titulo: Imágenes y campos
orden: 10
busqueda:
  - imread
  - imsave
  - imshow
  - quiver
  - streamplot
plantilla: curso
---

## Explicación

Matplotlib puede cargar, visualizar y guardar imágenes; también dibuja campos vectoriales y distribuciones temporales especializadas.

## Ejemplo [1] · Mostrar una imagen RGB sintética

```python probar
fig, ax = plt.subplots()
ax.imshow(np.array([[[1.,0,0],[0,1.,0]],[[0,0,1.],[1.,1.,1.]]]),interpolation='nearest')
```

Los tres componentes de cada píxel son rojo, verde y azul.

### Resultado

Imagen de 2 × 2 píxeles: rojo, verde, azul y blanco.

## Para recordar

Una matriz de píxeles no es lo mismo que una figura completa exportada.
