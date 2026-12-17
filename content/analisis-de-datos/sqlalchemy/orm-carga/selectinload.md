---
titulo: selectinload()
orden: 30
busqueda:
  - selectinload()
  - Reducir consultas de colecciones
plantilla: curso
---

## Explicación

Carga relaciones mediante una consulta adicional que utiliza las claves de las entidades principales.

## Ejemplo [1] · Reducir consultas de colecciones

```python probar
from sqlalchemy.orm import selectinload
n=[]
@sa.event.listens_for(engine,"before_cursor_execute")
def contar(*args):
    n.append(1)
with Session(engine) as s:
    cs=s.scalars(select(Cliente).options(selectinload(Cliente.pedidos))).all()
    print(sum(len(c.pedidos) for c in cs),len(n))
```

Es útil para colecciones; las claves compuestas requieren soporte de tuple IN.

### Resultado · Ver resultado

7 2

## Para recordar

Es útil para colecciones; las claves compuestas requieren soporte de tuple IN.

## Nota

Requiere la preparación ORM de Datos compartidos.
