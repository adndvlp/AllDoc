---
titulo: spines
orden: 90
busqueda:
  - spines
  - bordes
  - marco
plantilla: curso
---

## Explicación

Los `spines` son los bordes del área de dibujo; se pueden ocultar o modificar.

## Ejemplo [1] · Simplificar el marco

```python probar
fig, ax = plt.subplots()
ax.plot(meses, ventas)
ax.spines[['top','right']].set_visible(False)
```

Solo se ocultan el borde superior y el derecho.

### Resultado

Un panel con bordes inferior e izquierdo.

## Para recordar

Ocultar bordes no elimina los datos ni los ejes.
