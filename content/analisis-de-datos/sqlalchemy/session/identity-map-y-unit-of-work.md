---
titulo: identity map y unit of work
orden: 60
busqueda:
  - identity map y unit of work
  - Comprobar identidad
plantilla: curso
---

## Explicación

La identity map mantiene una instancia por identidad dentro de una sesión. Unit of work ordena y emite los cambios pendientes al hacer flush.

## Ejemplo [1] · Comprobar identidad

```python probar
with Session(engine) as s:
    a=s.get(Cliente,1)
    b=s.get(Cliente,1)
    print(a is b)
```

Dos lecturas de la misma identidad suelen compartir la misma instancia.

### Resultado · Ver resultado

True

## Para recordar

Dos lecturas de la misma identidad suelen compartir la misma instancia.

## Nota

Requiere la preparación ORM de Datos compartidos.
