---
titulo: Lazy loading y N+1
orden: 20
busqueda:
  - Lazy loading y N+1
  - Contar consultas lazy de clientes y pedidos
plantilla: curso
---

## Explicación

N+1 ocurre al consultar una lista y disparar una consulta adicional por cada objeto al acceder a su relación.

## Ejemplo [1] · Contar consultas lazy de clientes y pedidos

```python probar
n=[]
@sa.event.listens_for(engine,"before_cursor_execute")
def contar(*args):
    n.append(1)
with Session(engine) as s:
    cs=s.scalars(select(Cliente).order_by(Cliente.id)).all()
    print(sum(len(c.pedidos) for c in cs),len(n))
```

Inspecciona el SQL antes de optimizar.

### Resultado · Ver resultado

7 6

## Para recordar

Inspecciona el SQL antes de optimizar.

## Nota

Requiere la preparación ORM de Datos compartidos.
