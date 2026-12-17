---
titulo: Storage levels
orden: 20
busqueda:
  - Storage levels
  - persistir en disco
  - cache y checkpoint
plantilla: curso
---

## Explicación

`persist()` permite elegir un StorageLevel; los niveles especifican memoria, disco y serialización según la API.

## Ejemplo [1] · Persistir en disco

```python
from pyspark import StorageLevel
d = orders.persist(StorageLevel.DISK_ONLY)
print(d.count(),d.storageLevel.useDisk)
d.unpersist()
```

### Resultado

6, True.

## Para recordar

No caches indiscriminadamente DataFrames utilizados una sola vez.
