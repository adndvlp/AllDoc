---
titulo: rotation y tick_params
orden: 40
busqueda:
  - rotation
  - labelrotation
  - tick_params
  - labelsize
plantilla: curso
---

## Explicación

`tick_params()` configura apariencia de marcas y etiquetas, incluida su rotación.

## Ejemplo [1] · Rotar nombres de meses

```python probar
fig, ax = plt.subplots()
ax.bar(meses, ventas)
ax.tick_params(axis='x', labelrotation=45, labelsize=9)
fig.tight_layout()
```

La rotación se aplica a las etiquetas del eje x.

### Resultado

Etiquetas inclinadas 45 grados.

## Para recordar

Rotar etiquetas largas reduce colisiones.
