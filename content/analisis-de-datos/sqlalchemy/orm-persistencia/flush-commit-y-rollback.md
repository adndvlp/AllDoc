---
titulo: flush(), commit() y rollback()
orden: 40
busqueda:
  - flush(), commit() y rollback()
  - Ver un ID y revertir su inserción
plantilla: curso
---

## Explicación

flush sincroniza cambios con la base dentro de la transacción; commit confirma; rollback revierte.

## Ejemplo [1] · Ver un ID y revertir su inserción

```python probar
with Session(engine) as s:
    c=Cliente(nombre="Sol",alta=date(2026,1,8))
    s.add(c)
    s.flush()
    print(c.id)
    s.rollback()
valor(select(func.count()).select_from(clientes))
```

Después de un flush fallido llama rollback() antes de reutilizar la Session.

### Resultado · Ver resultado

```text
6
5
```

## Para recordar

Después de un flush fallido llama rollback() antes de reutilizar la Session.

## Nota

Requiere la preparación ORM de Datos compartidos.
