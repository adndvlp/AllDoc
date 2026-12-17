---
titulo: loadtxt y savetxt
orden: 20
busqueda:
  - loadtxt y savetxt
  - guardar y recuperar ventas en csv sin crear archivos permanentes.
plantilla: curso
---

## Explicación

loadtxt lee texto numérico regular; savetxt escribe valores con formato y delimitador configurables.

## Ejemplo [1] · Guardar y recuperar ventas en CSV sin crear archivos permanentes

```python probar
from io import StringIO
f = StringIO()
np.savetxt(f, ventas, delimiter=',', fmt='%d')
f.seek(0)
print(np.loadtxt(f, delimiter=',', dtype=int))
```

loadtxt no gestiona faltantes complejos; usa genfromtxt o pandas en esos casos.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[[100 150 200 250]
 [150 200 250 350]
 [200 200 200 150]]
```

## Para recordar

loadtxt no gestiona faltantes complejos; usa genfromtxt o pandas en esos casos.
