---
titulo: pool_recycle y pool_pre_ping
orden: 40
busqueda:
  - pool_recycle y pool_pre_ping
  - Activar controles de conexión
plantilla: curso
---

## Explicación

pool_recycle reemplaza conexiones viejas al volver a prestarlas; pool_pre_ping comprueba disponibilidad al obtener una conexión.

## Ejemplo [1] · Activar controles de conexión

```python probar
e=create_engine("sqlite://",pool_pre_ping=True,pool_recycle=1800)
with e.connect() as c:
    print(c.execute(text("SELECT 1")).scalar_one())
e.dispose()
```

Pre-ping no rescata una transacción interrumpida.

### Resultado · Ver resultado

1

## Para recordar

Pre-ping no rescata una transacción interrumpida.
