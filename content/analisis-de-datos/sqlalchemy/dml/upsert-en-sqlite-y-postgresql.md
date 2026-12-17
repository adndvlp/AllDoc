---
titulo: Upsert en SQLite y PostgreSQL
orden: 70
busqueda:
  - Upsert en SQLite y PostgreSQL
  - Actualizar un producto existente
plantilla: curso
---

## Explicación

El insert específico del dialecto proporciona on_conflict_do_update() y on_conflict_do_nothing().

## Ejemplo [1] · Actualizar un producto existente

```python probar
from sqlalchemy.dialects.sqlite import insert as upsert
s=upsert(productos).values(id=1,nombre="Mouse",precio=115)
s=s.on_conflict_do_update(index_elements=[productos.c.id],set_={"precio":s.excluded.precio})
with engine.begin() as conn:
    conn.execute(s)
valor(select(productos.c.precio).where(productos.c.id==1))
```

Define la restricción o columnas que representan el conflicto.

### Resultado · Ver resultado

115

## Para recordar

Define la restricción o columnas que representan el conflicto.

## Nota

PostgreSQL usa sqlalchemy.dialects.postgresql.insert con una API similar; no uses el insert genérico para estas extensiones.
