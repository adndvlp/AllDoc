---
titulo: Transient, pending, persistent, deleted y detached
orden: 50
busqueda:
  - Transient, pending, persistent, deleted y detached
  - Observar tres estados y separación
plantilla: curso
---

## Explicación

inspect(objeto) permite consultar estados del ORM: nuevo, pendiente, persistente, eliminado y separado.

## Ejemplo [1] · Observar tres estados y separación

```python probar
with Session(engine) as s:
    c=Cliente(nombre="Sol",alta=date(2026,1,8))
    print(inspect(c).transient)
    s.add(c)
    print(inspect(c).pending)
    s.flush()
    print(inspect(c).persistent)
    s.expunge(c)
    print(inspect(c).detached)
    s.rollback()
```

Una entidad detached no puede cargar atributos pendientes sin una sesión.

### Resultado · Ver resultado

```text
True
True
True
True
```

## Para recordar

Una entidad detached no puede cargar atributos pendientes sin una sesión.

## Nota

Requiere la preparación ORM de Datos compartidos.
