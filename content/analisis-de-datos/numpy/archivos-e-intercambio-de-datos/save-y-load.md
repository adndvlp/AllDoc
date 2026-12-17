---
titulo: save y load
orden: 40
busqueda:
  - save y load
  - guardar y recuperar un array binario.
plantilla: curso
---

## Explicación

save almacena un array en formato NPY y load lo recupera con su forma y dtype.

## Ejemplo [1] · Guardar y recuperar un array binario

```python probar
from io import BytesIO
f = BytesIO()
np.save(f, ventas)
f.seek(0)
a = np.load(f, allow_pickle=False)
print(np.array_equal(a, ventas), a.dtype)
```

Evita allow_pickle=True con archivos de origen no confiable.

### Resultado · Ver resultado en NumPy 2.3.5

```text
True int64
```

## Para recordar

Evita allow_pickle=True con archivos de origen no confiable.
