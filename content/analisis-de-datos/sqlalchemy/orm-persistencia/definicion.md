---
titulo: "ORM: persistencia y estados"
orden: 10
busqueda:
  - Definición
  - Modificar y confirmar una entidad
plantilla: curso
---

## Explicación

add(), delete() y cambios de atributos registran operaciones; flush() las envía a la transacción y commit() las confirma.

## Ejemplo [1] · Modificar y confirmar una entidad

```python probar
with Session(engine) as s:
    c=s.get(Cliente,1)
    c.nombre="Ana María"
    s.commit()
valor(select(clientes.c.nombre).where(clientes.c.id==1))
```

flush no es commit.

### Resultado · Ver resultado

Ana María

## Para recordar

flush no es commit.

## Nota

Requiere la preparación ORM de Datos compartidos.
