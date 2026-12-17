---
titulo: imread e imsave
orden: 20
busqueda:
  - imread
  - imsave
  - píxeles
  - RGB
  - RGBA
plantilla: curso
---

## Explicación

`imread()` carga píxeles desde un archivo; `imsave()` guarda un array como imagen.

## Ejemplo [1] · Guardar y recuperar una imagen

```python probar
ruta = salida/'matriz.png'
plt.imsave(ruta,matriz,cmap='viridis')
img = plt.imread(ruta)
fig, ax = plt.subplots()
ax.imshow(img)
print(img.shape)
```

La matriz escalar se convirtió a colores al guardarla.

### Resultado

Salida `(3, 3, 4)` para el PNG RGBA y nueve píxeles visibles.

## Para recordar

`imsave()` no guarda títulos ni ejes; para eso usa `savefig()`.
