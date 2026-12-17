---
titulo: Archivos e intercambio de datos
orden: 10
busqueda:
  - Archivos e intercambio de datos
  - guardar y recuperar ventas en csv sin crear archivos permanentes
  - qué es y cómo se usa.
plantilla: curso
---

## Explicación

NumPy puede leer y escribir texto numérico, archivos binarios propios y arrays mapeados en memoria.

## Ejemplo [1] · Guardar y recuperar ventas en CSV sin crear archivos permanentes

```python probar
from io import StringIO
f = StringIO()
np.savetxt(f, ventas, delimiter=',', fmt='%d')
f.seek(0)
print(np.loadtxt(f, delimiter=',', dtype=int))
```

Usa formatos de NumPy para conservar forma y dtype; usa herramientas tabulares para CSV complejos.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[[100 150 200 250]
 [150 200 250 350]
 [200 200 200 150]]
```

## Para recordar

Usa formatos de NumPy para conservar forma y dtype; usa herramientas tabulares para CSV complejos.
