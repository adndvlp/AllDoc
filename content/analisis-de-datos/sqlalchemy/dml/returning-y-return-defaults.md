---
titulo: returning() y return_defaults()
orden: 60
busqueda:
  - returning() y return_defaults()
  - Recuperar el ID insertado
plantilla: curso
---

## Explicación

returning() solicita columnas de las filas modificadas; return_defaults() obtiene defaults generados según soporte.

## Ejemplo [1] · Recuperar el ID insertado

```python probar
with engine.begin() as conn:
    print(conn.execute(insert(productos).values(nombre="Mesa",precio=400).returning(productos.c.id)).scalar_one())
```

No combines returning() y return_defaults() en la misma sentencia.

### Resultado · Ver resultado

4

## Para recordar

No combines returning() y return_defaults() en la misma sentencia.

## Nota

SQLite 3.35+ y PostgreSQL admiten RETURNING; MySQL no lo ofrece de forma general. SQL Server emplea OUTPUT mediante su dialecto.
