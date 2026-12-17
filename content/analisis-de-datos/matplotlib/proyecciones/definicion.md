---
titulo: Proyecciones 3D y polares
orden: 10
busqueda:
  - projection
  - polar
  - 3d
  - mplot3d
plantilla: curso
---

## Explicación

Las proyecciones definen cómo se representan las coordenadas. Matplotlib incluye ejes cartesianos, polares y tridimensionales.

## Ejemplo [1] · Representar tres variables

```python probar
fig, ax = plt.subplots(subplot_kw={'projection':'3d'})
ax.scatter(publicidad,ventas,pedidos)
ax.set_xlabel('Publicidad')
ax.set_ylabel('Ventas')
ax.set_zlabel('Pedidos')
```

El tercer eje representa pedidos.

### Resultado

Seis observaciones en un espacio tridimensional.

## Para recordar

Usa proyecciones especiales solo si la naturaleza de los datos lo requiere.
