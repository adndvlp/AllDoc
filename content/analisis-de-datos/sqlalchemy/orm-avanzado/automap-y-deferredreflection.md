---
titulo: Automap y DeferredReflection
orden: 80
busqueda:
  - Automap y DeferredReflection
  - Mapear una tabla ya existente
plantilla: curso
---

## Explicación

Automap genera mapeos a partir de metadatos reflejados; DeferredReflection aplaza la reflexión de clases declaradas.

## Ejemplo [1] · Mapear una tabla ya existente

```python probar
from sqlalchemy.ext.automap import automap_base
B=automap_base()
B.prepare(autoload_with=engine)
with Session(engine) as s:
    print(s.get(B.classes.clientes,1).nombre)
```

Automap requiere claves identificables y convenciones adecuadas.

### Resultado · Ver resultado

Ana

## Para recordar

Automap requiere claves identificables y convenciones adecuadas.
