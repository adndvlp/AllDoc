---
titulo: CSC
orden: 30
busqueda:
  - csc_array
  - sparse
  - columnas
plantilla: curso
---

## Explicación

Formato comprimido por columnas, adecuado para acceso por columnas.

## Ejemplo [1] · Consultar columna

```python probar
from scipy.sparse import csc_array
x = csc_array([[0,1,0],[2,0,0]])
print(x[:,1:2].toarray())
```

Se usa formato denso solo para mostrar este ejemplo pequeño.

### Resultado

```text
[[1]
 [0]]
```

## Para recordar

Convierte de CSR a CSC cuando convenga.
