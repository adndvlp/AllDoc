---
titulo: Distancia coseno
orden: 30
busqueda:
  - cosine
  - distancia
  - similitud
plantilla: curso
---

## Explicación

Mide uno menos la similitud coseno, basada en orientación de vectores no nulos.

## Ejemplo [1] · Comparar patrones de consumo

```python probar
from scipy.spatial.distance import cosine
print(round(cosine([1,2],[2,4]), 6))
```

Los patrones tienen la misma dirección.

### Resultado

```text
0.0
```

## Para recordar

Vectores proporcionales positivos tienen distancia cero.
