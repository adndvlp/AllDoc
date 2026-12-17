---
titulo: Metadatos del servidor
orden: 30
busqueda:
  - information_schema
  - show columns
  - metadata
plantilla: curso
---

## Explicación

INFORMATION_SCHEMA y SHOW permiten descubrir estructuras y configuraciones mediante SQL.

## Ejemplo [1] · Consultar las tablas del laboratorio

```python
with abrir() as cnx, cnx.cursor(buffered=True) as cur:
    cur.execute("SELECT TABLE_NAME FROM information_schema.TABLES WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME IN ('customers','orders') ORDER BY TABLE_NAME")
    print(cur.fetchall())
```

### Resultado

[('customers',), ('orders',)].

## Para recordar

Filtra por esquema; la visibilidad depende de permisos.
