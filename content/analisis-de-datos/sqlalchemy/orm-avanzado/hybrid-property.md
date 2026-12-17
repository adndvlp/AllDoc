---
titulo: hybrid_property
orden: 20
busqueda:
  - hybrid_property
  - Consultar un cálculo híbrido
plantilla: curso
---

## Explicación

Un atributo híbrido puede funcionar como cálculo Python en una instancia y como expresión SQL en una clase.

## Ejemplo [1] · Consultar un cálculo híbrido

```python probar
from sqlalchemy.ext.hybrid import hybrid_property
class B(DeclarativeBase):
    pass
class Producto(B):
    __table__=productos
    @hybrid_property
    def doble(self):
        return self.precio*2
with Session(engine) as s:
    print(s.get(Producto,1).doble)
    print(s.scalars(select(Producto.doble).where(Producto.id==2)).one())
```

Si la lógica Python y SQL difiere, define su expresión explícitamente.

### Resultado · Ver resultado

```text
200
400
```

## Para recordar

Si la lógica Python y SQL difiere, define su expresión explícitamente.
