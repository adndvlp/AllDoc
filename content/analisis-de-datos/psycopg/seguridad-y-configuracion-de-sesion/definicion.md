---
titulo: Seguridad y configuración de sesión
orden: 10
busqueda:
  - Definición
  - Identificar el usuario de sesión
  - Seguridad y configuración de sesión
plantilla: curso
---

## Explicación

Las conexiones admiten opciones de autenticación, cifrado, tiempos de espera y configuración de PostgreSQL. Los permisos efectivos son los del usuario de la base.

## Ejemplo [1] · Identificar el usuario de sesión

```python
print(cur.execute("SELECT current_user").fetchone()[0])
```

El controlador no sustituye la seguridad del servidor.

### Resultado

Nombre del rol autenticado en PostgreSQL.

## Para recordar

El controlador no sustituye la seguridad del servidor.
