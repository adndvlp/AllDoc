---
titulo: Vistas e índices
orden: 50
busqueda:
  - Vistas e índices
  - Crear y descubrir una vista
plantilla: curso
---

## Explicación

get_view_names(), get_view_definition() y get_indexes() permiten explorar objetos existentes.

## Ejemplo [1] · Crear y descubrir una vista

```python probar
with engine.begin() as conn:
    conn.execute(text("CREATE VIEW ventas AS SELECT id,monto FROM pedidos"))
i=inspect(engine)
print(i.get_view_names())
print(i.get_view_definition("ventas"))
```

Una vista reflejada no implica que tenga una clave primaria declarada.

### Resultado · Ver resultado

```text
['ventas']
CREATE VIEW ventas AS SELECT id,monto FROM pedidos
```

## Para recordar

Una vista reflejada no implica que tenga una clave primaria declarada.
