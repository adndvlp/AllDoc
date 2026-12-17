---
titulo: registry() y mapeo imperativo
orden: 40
busqueda:
  - registry() y mapeo imperativo
  - Mapear productos sin anotaciones declarativas
plantilla: curso
---

## Explicación

registry administra mappers. map_imperatively() enlaza una clase común con una Table.

## Ejemplo [1] · Mapear productos sin anotaciones declarativas

```python probar
from sqlalchemy.orm import registry
r=registry()
class Producto:
    pass
r.map_imperatively(Producto,productos)
with Session(engine) as s:
    print(s.get(Producto,2).nombre)
```

El mapeo declarativo es la opción habitual para código nuevo.

### Resultado · Ver resultado

Teclado

## Para recordar

El mapeo declarativo es la opción habitual para código nuevo.
