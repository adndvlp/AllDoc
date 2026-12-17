---
titulo: add() y add_all()
orden: 20
busqueda:
  - add() y add_all()
  - Insertar un cliente
plantilla: curso
---

## Explicación

add() registra una instancia; add_all() registra varias. El INSERT ocurre durante flush.

## Ejemplo [1] · Insertar un cliente

```python probar
with Sesion.begin() as s:
    c=Cliente(nombre="Sol",alta=date(2026,1,8))
    s.add(c)
    s.flush()
    print(c.id)
```

Una instancia nueva puede no tener ID hasta el flush.

### Resultado · Ver resultado

6

## Para recordar

Una instancia nueva puede no tener ID hasta el flush.

## Nota

Requiere la preparación ORM de Datos compartidos.
