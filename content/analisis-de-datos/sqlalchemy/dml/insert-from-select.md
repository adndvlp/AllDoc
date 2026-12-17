---
titulo: insert().from_select()
orden: 30
busqueda:
  - insert().from_select()
  - Guardar un catálogo reducido
plantilla: curso
---

## Explicación

INSERT FROM SELECT copia filas de una consulta directamente en la base.

## Ejemplo [1] · Guardar un catálogo reducido

```python probar
m=MetaData()
t=Table("catalogo",m,Column("nombre",String),Column("precio",Integer))
m.create_all(engine)
with engine.begin() as conn:
    conn.execute(insert(t).from_select(["nombre","precio"],select(productos.c.nombre,productos.c.precio).where(productos.c.precio>=200)))
ver(select(t).order_by(t.c.precio))
```

El orden y tipo de las columnas destino deben coincidir.

### Resultado · Ver resultado

```text
('nombre', 'precio')
[('Teclado', 200), ('Silla', 300)]
```

## Para recordar

El orden y tipo de las columnas destino deben coincidir.
