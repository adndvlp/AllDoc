---
titulo: merge() y expunge()
orden: 80
busqueda:
  - merge() y expunge()
  - Reasociar estado de una entidad
plantilla: curso
---

## Explicación

merge() copia estado a una instancia administrada y devuelve esa instancia. expunge() separa un objeto de la sesión; expunge_all() separa todos.

## Ejemplo [1] · Reasociar estado de una entidad

```python probar
with Session(engine) as s:
    c=s.get(Cliente,1)
    s.expunge(c)
    c.nombre="Anita"
    otro=s.merge(c)
    print(otro is c,otro.nombre,inspect(otro).persistent)
```

Usa el objeto devuelto por merge(), no el original.

### Resultado · Ver resultado

False Anita True

## Para recordar

Usa el objeto devuelto por merge(), no el original.

## Nota

Requiere la preparación ORM de Datos compartidos.
