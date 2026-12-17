---
titulo: genfromtxt
orden: 30
busqueda:
  - genfromtxt
  - leer un csv con un valor faltante.
plantilla: curso
---

## Explicación

Lee texto y permite reconocer valores ausentes, encabezados y tipos. Para float, los datos vacíos suelen convertirse en NaN.

## Ejemplo [1] · Leer un CSV con un valor faltante

```python probar
from io import StringIO
f = StringIO(chr(10).join(['id,importe', '1,100', '2,', '3,300']))
print(np.genfromtxt(f, delimiter=',', skip_header=1))
```

Configura delimiter y skip_header según el archivo.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[[  1. 100.]
 [  2.  nan]
 [  3. 300.]]
```

## Para recordar

Configura delimiter y skip_header según el archivo.
