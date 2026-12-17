---
titulo: Permisos y mínimo privilegio
orden: 70
busqueda:
  - Permisos y mínimo privilegio
  - Comprobar el permiso de lectura
  - Seguridad y configuración de sesión
plantilla: curso
---

## Explicación

Las consultas se ejecutan con los permisos del rol de conexión. Un usuario de reportes normalmente no necesita privilegios para modificar tablas.

## Ejemplo [1] · Comprobar el permiso de lectura

```python
cur.execute("SELECT has_table_privilege(current_user, 'clientes', 'SELECT')")
print(cur.fetchone())
```

`read_only` no reemplaza GRANT y REVOKE administrados en el servidor.

### Resultado

`(True,)` para el usuario que creó el dataset.

## Para recordar

`read_only` no reemplaza GRANT y REVOKE administrados en el servidor.
