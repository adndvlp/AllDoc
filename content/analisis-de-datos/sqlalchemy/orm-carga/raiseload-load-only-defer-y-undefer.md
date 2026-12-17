---
titulo: raiseload(), load_only(), defer() y undefer()
orden: 60
busqueda:
  - raiseload(), load_only(), defer() y undefer()
  - Consultar solo atributos necesarios
plantilla: curso
---

## Explicación

raiseload() evita cargas lazy accidentales de relaciones. load_only/defer/undefer controlan columnas cargadas.

## Ejemplo [1] · Consultar solo atributos necesarios

```python probar
from sqlalchemy.orm import load_only,raiseload
with Session(engine) as s:
    c=s.scalars(select(Cliente).options(load_only(Cliente.nombre),raiseload(Cliente.pedidos)).where(Cliente.id==1)).one()
    print(c.nombre, "pais" in inspect(c).unloaded)
    try:
        print(c.pedidos)
    except sa.exc.InvalidRequestError:
        print("carga lazy bloqueada")
```

Acceder a una columna diferida puede generar SQL adicional.

### Resultado · Ver resultado

```text
Ana True
carga lazy bloqueada
```

## Para recordar

Acceder a una columna diferida puede generar SQL adicional.

## Nota

Requiere la preparación ORM de Datos compartidos.
