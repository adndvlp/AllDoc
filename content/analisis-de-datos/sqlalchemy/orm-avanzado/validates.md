---
titulo: validates()
orden: 70
busqueda:
  - validates()
  - Normalizar una categoría
plantilla: curso
---

## Explicación

Un validador ORM intercepta asignaciones normales a atributos. No reemplaza restricciones de base.

## Ejemplo [1] · Normalizar una categoría

```python probar
from sqlalchemy.orm import validates
class B(DeclarativeBase):
    pass
class Producto(B):
    __table__=productos
    @validates("categoria")
    def normalizar(self,key,value):
        return value.strip()
p=Producto(categoria=" Tech ")
print(p.categoria)
```

Las escrituras Core o SQL directo no pasan por este validador.

### Resultado · Ver resultado

Tech

## Para recordar

Las escrituras Core o SQL directo no pasan por este validador.
