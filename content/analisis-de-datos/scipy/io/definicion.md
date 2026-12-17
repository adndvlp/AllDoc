---
titulo: Archivos científicos
orden: 10
busqueda:
  - scipy.io
  - loadmat
  - savemat
  - mmread
plantilla: curso
---

## Explicación

Lee y escribe formatos científicos, como MATLAB MAT y Matrix Market. Para CSV y Excel suelen usarse otras bibliotecas.

## Ejemplo [1] · Guardar y recuperar una matriz MAT en memoria

```python probar
from scipy.io import savemat, loadmat
from io import BytesIO
b = BytesIO()
savemat(b, {"ventas": ventas})
b.seek(0)
print(loadmat(b)["ventas"].ravel())
```

BytesIO evita crear archivos en el disco.

### Resultado

```text
[100. 120. 120. 140. 220.]
```

## Para recordar

Usa el lector específico del formato.
