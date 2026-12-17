---
titulo: association_proxy
orden: 40
busqueda:
  - association_proxy
  - Exponer los IDs de pedidos de un cliente
plantilla: curso
---

## Explicación

Expone atributos de entidades relacionadas mediante una propiedad intermediaria.

## Ejemplo [1] · Exponer los IDs de pedidos de un cliente

```python probar
from sqlalchemy.ext.associationproxy import association_proxy
Cliente.ids_pedidos=association_proxy("pedidos","id")
with Session(engine) as s:
    print(sorted(s.get(Cliente,1).ids_pedidos))
```

No sustituye necesariamente a JOIN en consultas complejas.

### Resultado · Ver resultado

[101, 102]

## Para recordar

No sustituye necesariamente a JOIN en consultas complejas.

## Nota

Requiere la preparación ORM de Datos compartidos.
