---
titulo: expanding=True
orden: 40
busqueda:
  - expanding=True
  - Filtrar varios clientes dinámicamente
plantilla: curso
---

## Explicación

Expande un parámetro que contiene una lista para una condición IN.

## Ejemplo [1] · Filtrar varios clientes dinámicamente

```python probar
stmt = select(clientes.c.nombre).where(clientes.c.id.in_(bindparam("ids", expanding=True))).order_by(clientes.c.id)
ver(stmt, {"ids":[1,3]})
```

No concatena los elementos manualmente; no sirve para executemany.

### Resultado · Ver resultado

```text
('nombre',)
[('Ana',), ('Marta',)]
```

## Para recordar

No concatena los elementos manualmente; no sirve para executemany.
