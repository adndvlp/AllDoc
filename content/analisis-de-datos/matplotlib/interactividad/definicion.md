---
titulo: Interactividad, animación y backends
orden: 10
busqueda:
  - backend
  - interactive
  - eventos
  - renderizado
plantilla: curso
---

## Explicación

Los backends determinan cómo se renderizan y presentan figuras. Con un backend interactivo se pueden usar eventos, widgets y animaciones.

## Ejemplo [1] · Consultar el backend activo

```python probar
print(mpl.get_backend())
```

El backend depende del entorno de ejecución.

### Resultado

Nombre del backend, por ejemplo `Agg` en un entorno sin pantalla.

## Para recordar

Un backend de exportación no ofrece necesariamente una ventana interactiva.
