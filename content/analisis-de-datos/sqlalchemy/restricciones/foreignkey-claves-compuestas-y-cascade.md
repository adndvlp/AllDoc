---
titulo: ForeignKey, claves compuestas y CASCADE
orden: 30
busqueda:
  - ForeignKey, claves compuestas y CASCADE
  - Inspeccionar una clave foránea
plantilla: curso
---

## Explicación

ForeignKey enlaza una columna; ForeignKeyConstraint permite enlazar varias. ondelete y onupdate describen acciones de la base.

## Ejemplo [1] · Inspeccionar una clave foránea

```python probar
fk=next(iter(pedidos.c.cliente_id.foreign_keys))
print(fk.target_fullname)
```

CASCADE de la base no equivale a cascade del ORM.

### Resultado · Ver resultado

clientes.id

## Para recordar

CASCADE de la base no equivale a cascade del ORM.

## Nota

Ejemplo de configuración: ForeignKey("clientes.id", ondelete="CASCADE"). En SQLite activa PRAGMA foreign_keys, como en la preparación.
