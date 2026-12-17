---
titulo: Matrix Market
orden: 30
busqueda:
  - mmread
  - mmwrite
  - sparse
plantilla: curso
---

## Explicación

mmwrite y mmread intercambian matrices densas o dispersas en formato Matrix Market.

## Ejemplo [1] · Guardar y recuperar matriz

```python
from scipy.io import mmwrite, mmread
from io import BytesIO
b = BytesIO()
mmwrite(b, np.array([[1,0],[0,2]]))
b.seek(0)
print(mmread(b))
```

El contenido se recupera sin archivos externos. Ejecuta este ejemplo en Python local: Matrix Market requiere hilos que el editor web no admite.

### Resultado

```text
[[1 0]
 [0 2]]
```

## Para recordar

Conserva dimensiones y valores de matrices.
