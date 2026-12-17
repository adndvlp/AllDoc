---
titulo: update().where().values()
orden: 40
busqueda:
  - update().where().values()
  - Actualizar un precio
plantilla: curso
---

## Explicación

UPDATE cambia las filas que cumplen WHERE. values() determina qué columnas cambian.

## Ejemplo [1] · Actualizar un precio

```python probar
with engine.begin() as conn:
    conn.execute(update(productos).where(productos.c.id==1).values(precio=110))
valor(select(productos.c.precio).where(productos.c.id==1))
```

Sin WHERE puede modificar toda la tabla.

### Resultado · Ver resultado

110

## Para recordar

Sin WHERE puede modificar toda la tabla.
