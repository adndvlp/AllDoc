---
titulo: new, dirty y deleted
orden: 60
busqueda:
  - new, dirty y deleted
  - Inspeccionar cambios pendientes
plantilla: curso
---

## Explicación

Las colecciones de Session muestran objetos nuevos, modificados y marcados para borrar.

## Ejemplo [1] · Inspeccionar cambios pendientes

```python probar
with Session(engine) as s:
    c=s.get(Cliente,1)
    c.nombre="Anita"
    print(c in s.dirty,s.is_modified(c))
```

dirty puede incluir modificaciones que no produzcan un UPDATE real.

### Resultado · Ver resultado

True True

## Para recordar

dirty puede incluir modificaciones que no produzcan un UPDATE real.

## Nota

Requiere la preparación ORM de Datos compartidos.
