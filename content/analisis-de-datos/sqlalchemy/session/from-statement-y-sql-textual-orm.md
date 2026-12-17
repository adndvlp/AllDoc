---
titulo: from_statement() y SQL textual ORM
orden: 50
busqueda:
  - from_statement() y SQL textual ORM
  - Leer entidades desde SQL textual
plantilla: curso
---

## Explicación

from_statement() permite cargar entidades a partir de una sentencia completa compatible con el mapeo.

## Ejemplo [1] · Leer entidades desde SQL textual

```python probar
with Session(engine) as s:
    stmt=select(Cliente).from_statement(text("SELECT * FROM clientes WHERE id = :id"))
    print(s.scalars(stmt,{"id":1}).one().nombre)
```

La consulta debe devolver la clave y las columnas necesarias para la entidad.

### Resultado · Ver resultado

Ana

## Para recordar

La consulta debe devolver la clave y las columnas necesarias para la entidad.

## Nota

Requiere la preparación ORM de Datos compartidos.
