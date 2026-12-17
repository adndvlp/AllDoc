---
titulo: Core frente a ORM
orden: 30
busqueda:
  - Core frente a ORM
  - Comparar dos consultas equivalentes
plantilla: curso
---

## Explicación

Core usa Table y expresiones; ORM usa clases mapeadas y Session. Ambos comparten el motor de expresiones SQL.

## Ejemplo [1] · Comparar dos consultas equivalentes

```python probar
ver(select(clientes.c.nombre).order_by(clientes.c.id))
with Session(engine) as s:
    print(s.scalars(select(Cliente.nombre).order_by(Cliente.id)).all())
```

No necesitas ORM para consultar datos de análisis.

### Resultado · Ver resultado

```text
('nombre',)
[('Ana',), ('Luis',), ('Marta',), ('Noa',), ('Eva',)]
['Ana', 'Luis', 'Marta', 'Noa', 'Eva']
```

## Para recordar

No necesitas ORM para consultar datos de análisis.

## Nota

Requiere la preparación ORM de Datos compartidos.
