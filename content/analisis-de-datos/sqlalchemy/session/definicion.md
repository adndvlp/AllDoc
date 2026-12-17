---
titulo: Session y consultas ORM
orden: 10
busqueda:
  - Definición
  - Consultar una lista de entidades
plantilla: curso
---

## Explicación

Session administra la transacción ORM y las entidades que carga o modifica. No es una conexión global ni debe compartirse entre tareas concurrentes.

## Ejemplo [1] · Consultar una lista de entidades

```python probar
with Session(engine) as s:
    cs=s.scalars(select(Cliente).order_by(Cliente.id)).all()
    print([c.nombre for c in cs])
```

Una Session por unidad de trabajo; ciérrala al terminar.

### Resultado · Ver resultado

['Ana', 'Luis', 'Marta', 'Noa', 'Eva']

## Para recordar

Una Session por unidad de trabajo; ciérrala al terminar.

## Nota

Requiere la preparación ORM de Datos compartidos.
