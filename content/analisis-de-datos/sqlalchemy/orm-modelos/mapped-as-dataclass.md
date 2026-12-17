---
titulo: mapped_as_dataclass()
orden: 50
busqueda:
  - mapped_as_dataclass()
  - Construir una entidad como dataclass
plantilla: curso
---

## Explicación

Integra modelos ORM con dataclasses, generando métodos como __init__ según configuración.

## Ejemplo [1] · Construir una entidad como dataclass

```python probar
from sqlalchemy.orm import MappedAsDataclass
class B(MappedAsDataclass,DeclarativeBase):
    pass
class Region(B):
    __tablename__="regiones"
    id: Mapped[int]=mapped_column(primary_key=True,init=False)
    nombre: Mapped[str]
r=Region(nombre="Centro")
print(r.nombre,r.id)
```

Los campos generados por la base pueden usar init=False.

### Resultado · Ver resultado

Centro None

## Para recordar

Los campos generados por la base pueden usar init=False.
