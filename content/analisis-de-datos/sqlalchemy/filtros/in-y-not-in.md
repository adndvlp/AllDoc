---
titulo: in_() y not_in()
orden: 50
busqueda:
  - in_() y not_in()
  - Consultar dos países
plantilla: curso
---

## Explicación

in_() compara contra una lista o subconsulta; not_in() la niega.

## Ejemplo [1] · Consultar dos países

```python probar
ver(select(clientes.c.nombre).where(clientes.c.pais.in_(["MX","ES"])).order_by(clientes.c.id))
```

NOT IN con NULL requiere cuidado por la lógica SQL de tres valores.

### Resultado · Ver resultado

```text
('nombre',)
[('Ana',), ('Luis',), ('Marta',), ('Eva',)]
```

## Para recordar

NOT IN con NULL requiere cuidado por la lógica SQL de tres valores.
