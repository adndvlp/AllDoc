---
titulo: CSR
orden: 20
busqueda:
  - csr_array
  - sparse
  - filas
plantilla: curso
---

## Explicación

Formato comprimido por filas, eficiente para operaciones orientadas a filas y productos matriz-vector.

## Ejemplo [1] · Multiplicar por un vector

```python probar
from scipy.sparse import csr_array
x = csr_array([[0,1,0],[2,0,0]])
print(x @ np.array([10,20,30]))
```

Se devuelve el producto de cada fila.

### Resultado

```text
[20 20]
```

## Para recordar

@ es producto matricial; * es elemento a elemento en sparse arrays.
