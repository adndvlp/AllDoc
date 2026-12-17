---
titulo: Coordenadas polares
orden: 30
busqueda:
  - projection='polar'
  - radianes
  - theta
  - r
plantilla: curso
---

## Explicación

Un eje polar representa un ángulo theta en radianes y una distancia radial r.

## Ejemplo [1] · Representar magnitudes por dirección

```python probar
fig, ax = plt.subplots(subplot_kw={'projection':'polar'})
ax.scatter(np.deg2rad([0,90,180,270]),[1,2,3,4])
```

Los ángulos se convierten antes de dibujar.

### Resultado

Cuatro puntos en direcciones cardinales con radios 1, 2, 3 y 4.

## Para recordar

Convierte grados a radianes si los datos originales están en grados.
