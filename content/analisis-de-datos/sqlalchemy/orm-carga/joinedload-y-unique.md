---
titulo: joinedload() y unique()
orden: 40
busqueda:
  - joinedload() y unique()
  - Cargar clientes con sus pedidos
plantilla: curso
---

## Explicación

joinedload() carga mediante un JOIN adicional. Al cargar colecciones con joinedload, aplica unique() al resultado ORM.

## Ejemplo [1] · Cargar clientes con sus pedidos

```python probar
from sqlalchemy.orm import joinedload
with Session(engine) as s:
    cs=s.scalars(select(Cliente).options(joinedload(Cliente.pedidos)).order_by(Cliente.id)).unique().all()
    print([(c.nombre,len(c.pedidos)) for c in cs])
```

El JOIN de carga no sustituye el JOIN que filtra la consulta.

### Resultado · Ver resultado

[('Ana', 2), ('Luis', 2), ('Marta', 2), ('Noa', 1), ('Eva', 0)]

## Para recordar

El JOIN de carga no sustituye el JOIN que filtra la consulta.

## Nota

Requiere la preparación ORM de Datos compartidos.
