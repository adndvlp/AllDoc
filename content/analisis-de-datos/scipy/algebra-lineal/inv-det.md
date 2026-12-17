---
titulo: inv y det
orden: 30
busqueda:
  - inv
  - det
  - inversa
  - determinante
plantilla: curso
---

## Explicación

inv obtiene la inversa de una matriz no singular; det calcula su determinante.

## Ejemplo [1] · Calcular inversa y determinante

```python probar
from scipy import linalg
A = np.array([[2,0],[0,4]])
print(linalg.inv(A))
print(linalg.det(A))
```

La inversa revierte la transformación lineal.

### Resultado

```text
[[0.5  0.  ]
 [0.   0.25]]
8.0
```

## Para recordar

Determinante cero indica singularidad matemática; numéricamente no basta para medir condicionamiento.
