---
titulo: MATLAB MAT
orden: 20
busqueda:
  - savemat
  - loadmat
  - matlab
plantilla: curso
---

## Explicación

savemat escribe variables y loadmat recupera un diccionario de datos.

## Ejemplo [1] · Recuperar variable desde MAT

```python probar
from scipy.io import savemat, loadmat
from io import BytesIO
b = BytesIO()
savemat(b, {'x': np.array([1,2,3])})
b.seek(0)
print(loadmat(b)['x'].shape)
```

El vector se recupera como matriz fila con la configuración usada.

### Resultado

```text
(1, 3)
```

## Para recordar

El formato MAT v7.3 usa HDF5 y no lo lee loadmat directamente.
