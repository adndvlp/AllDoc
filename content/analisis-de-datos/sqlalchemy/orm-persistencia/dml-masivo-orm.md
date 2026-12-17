---
titulo: DML masivo ORM
orden: 100
busqueda:
  - DML masivo ORM
  - Actualizar un conjunto de entidades
plantilla: curso
---

## Explicación

Session.execute() puede ejecutar INSERT, UPDATE y DELETE sobre modelos. Las estrategias de sincronización coordinan objetos cargados.

## Ejemplo [1] · Actualizar un conjunto de entidades

```python probar
with Sesion.begin() as s:
    s.execute(update(Cliente).where(Cliente.pais=="MX").values(pais="Mexico"))
ver(select(clientes.c.nombre).where(clientes.c.pais=="Mexico").order_by(clientes.c.id))
```

No confundir un UPDATE de conjunto con modificar objetos uno por uno.

### Resultado · Ver resultado

```text
('nombre',)
[('Ana',), ('Luis',)]
```

## Para recordar

No confundir un UPDATE de conjunto con modificar objetos uno por uno.

## Nota

Requiere la preparación ORM de Datos compartidos.
