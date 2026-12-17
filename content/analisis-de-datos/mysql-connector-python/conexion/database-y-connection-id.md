---
titulo: database y connection_id
orden: 50
busqueda:
  - base activa
  - id sesión
  - server_info
plantilla: curso
---

## Explicación

database identifica el esquema activo y connection_id identifica la sesión en el servidor.

## Ejemplo [1] · Consultar la identidad de una sesión

```python
with abrir() as cnx:
    print(cnx.database, cnx.connection_id, cnx.server_info)
```

### Resultado

Nombre de base, identificador numérico y versión del servidor.

## Para recordar

Cada conexión tiene su propia sesión.
