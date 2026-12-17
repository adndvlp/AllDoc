---
titulo: "ORM: carga de relaciones y rendimiento"
orden: 10
busqueda:
  - Definición
  - Cargar clientes y pedidos en lotes
plantilla: curso
---

## Explicación

Las estrategias de carga determinan cuándo y cómo se consultan relaciones. Lazy loading consulta al acceder; eager loading prepara datos de antemano.

## Ejemplo [1] · Cargar clientes y pedidos en lotes

```python probar
from sqlalchemy.orm import selectinload
with Session(engine) as s:
    cs=s.scalars(select(Cliente).options(selectinload(Cliente.pedidos)).order_by(Cliente.id)).all()
    print([(c.nombre,len(c.pedidos)) for c in cs])
```

Elige según cardinalidad y volumen, no cargues todo siempre.

### Resultado · Ver resultado

[('Ana', 2), ('Luis', 2), ('Marta', 2), ('Noa', 1), ('Eva', 0)]

## Para recordar

Elige según cardinalidad y volumen, no cargues todo siempre.

## Nota

Requiere la preparación ORM de Datos compartidos.
