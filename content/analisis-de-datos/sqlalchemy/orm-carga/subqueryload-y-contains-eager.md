---
titulo: subqueryload() y contains_eager()
orden: 50
busqueda:
  - subqueryload() y contains_eager()
  - Reutilizar un JOIN para cargar una colección
plantilla: curso
---

## Explicación

subqueryload() carga desde una subconsulta; contains_eager() usa un JOIN escrito explícitamente para poblar una relación.

## Ejemplo [1] · Reutilizar un JOIN para cargar una colección

```python probar
from sqlalchemy.orm import contains_eager
with Session(engine) as s:
    stmt=select(Cliente).join(Cliente.pedidos).options(contains_eager(Cliente.pedidos)).where(Cliente.id==1)
    c=s.scalars(stmt).unique().one()
    print(sorted(p.id for p in c.pedidos))
```

Con contains_eager() el filtro del JOIN puede dejar una colección parcial.

### Resultado · Ver resultado

[101, 102]

## Para recordar

Con contains_eager() el filtro del JOIN puede dejar una colección parcial.

## Nota

Requiere la preparación ORM de Datos compartidos.
