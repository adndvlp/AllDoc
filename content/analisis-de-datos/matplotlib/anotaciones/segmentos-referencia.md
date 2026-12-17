---
titulo: hlines y vlines
orden: 60
busqueda:
  - hlines
  - vlines
  - segmentos
  - líneas múltiples
plantilla: curso
---

## Explicación

`hlines()` y `vlines()` dibujan segmentos con extremos en coordenadas de datos.

## Ejemplo [1] · Mostrar segmentos de control

```python probar
fig, ax = plt.subplots()
ax.plot([0,1,2,3],[10,20,15,30])
ax.hlines([12,25],xmin=0,xmax=2)
ax.vlines([1,3],ymin=0,ymax=[20,30])
```

Los extremos se expresan en las unidades de cada eje.

### Resultado

Dos segmentos horizontales y dos verticales.

## Para recordar

Usa estas funciones cuando necesites limitar la longitud de las referencias.
