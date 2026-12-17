---
titulo: API especializada e interoperabilidad
orden: 10
busqueda:
  - constants
  - conversion
  - abstracts
  - connection_cext
plantilla: curso
---

## Explicación

La API pública incluye constantes, conversores, metadatos y comandos de nivel inferior para necesidades específicas.

## Ejemplo [1] · Consultar las clases disponibles

```python
from mysql.connector import constants, conversion, errors, pooling
print(constants.FieldType.LONG, conversion.MySQLConverter.__name__)
```

### Resultado

3 MySQLConverter.

## Para recordar

Prefiere connect, cursor y execute sobre detalles internos del protocolo.
