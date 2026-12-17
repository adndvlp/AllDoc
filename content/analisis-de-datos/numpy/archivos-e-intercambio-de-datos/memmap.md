---
titulo: memmap
orden: 60
busqueda:
  - memmap
  - crear y consultar un archivo mapeado temporal.
plantilla: curso
---

## Explicación

Mapea un archivo binario para acceder a regiones del array sin cargarlo completo de una vez.

## Ejemplo [1] · Crear y consultar un archivo mapeado temporal

```python
from tempfile import TemporaryDirectory
from pathlib import Path
with TemporaryDirectory() as d:
    p = Path(d) / 'ventas.bin'
    a = np.memmap(p, dtype='int64', mode='w+', shape=(3, 4))
    a[:] = ventas
    a.flush()
    del a
    b = np.memmap(p, dtype='int64', mode='r', shape=(3, 4))
    print(b[1])
    del b
```

Especifica dtype y shape correctos; mode='r' abre solo lectura. No elimina la necesidad de almacenamiento ni memoria de trabajo. Ejecuta este ejemplo en Python local. El sistema de archivos del editor no admite este mapeo.

### Resultado · Ver resultado en NumPy 2.3.5

```text
[150 200 250 350]
```

## Para recordar

Especifica dtype y shape correctos; mode='r' abre solo lectura. No elimina la necesidad de almacenamiento ni memoria de trabajo.
