---
titulo: TypesRegistry
orden: 60
busqueda:
  - TypesRegistry
  - Buscar el tipo entero en el registro
  - Adaptación personalizada
plantilla: curso
---

## Explicación

El registro de tipos permite localizar metadatos por nombre u OID. Los tipos personalizados pueden registrarse para que los adaptadores conozcan sus identificadores.

## Ejemplo [1] · Buscar el tipo entero en el registro

```python
from psycopg.types import TypesRegistry
print(isinstance(conn.adapters.types, TypesRegistry))
print(conn.adapters.types["int4"].oid)
```

Los metadatos del tipo no son lo mismo que su loader.

### Resultado

`True`, luego `23`.

## Para recordar

Los metadatos del tipo no son lo mismo que su loader.

## Nota

`TypeInfo.register(conn)` añade metadatos; los registradores específicos pueden instalar adaptadores también.
