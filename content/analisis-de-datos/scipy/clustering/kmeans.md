---
titulo: kmeans
orden: 50
busqueda:
  - kmeans
  - vq
  - centroides
plantilla: curso
---

## Explicación

Estima centroides que representan grupos de puntos; requiere elegir k o centroides iniciales.

## Ejemplo [1] · Obtener centroides y asignaciones

```python probar
from scipy.cluster.vq import kmeans, vq
x = np.array([[0.,0.],[0.,1.],[10.,10.],[10.,11.]])
centros, dist = kmeans(x, np.array([[0.,0.],[10.,10.]]))
print(centros)
print(vq(x, centros)[0])
```

Se inicializa con dos centroides para reproducibilidad.

### Resultado

```text
[[ 0.   0.5]
 [10.  10.5]]
[0 0 1 1]
```

## Para recordar

Escala datos y comprueba estabilidad del resultado.
