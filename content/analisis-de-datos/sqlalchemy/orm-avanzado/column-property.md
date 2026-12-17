---
titulo: column_property()
orden: 30
busqueda:
  - column_property()
  - Exponer el doble del precio
plantilla: curso
---

## Explicación

Mapea una expresión SQL como atributo ORM que se carga junto a la entidad.

## Ejemplo [1] · Exponer el doble del precio

```python probar
from sqlalchemy.orm import column_property
class B(DeclarativeBase):
    pass
class Producto(B):
    __table__=productos
    doble=column_property(productos.c.precio*2)
with Session(engine) as s:
    print(s.get(Producto,3).doble)
```

No es una columna física nueva en la base.

### Resultado · Ver resultado

600

## Para recordar

No es una columna física nueva en la base.
