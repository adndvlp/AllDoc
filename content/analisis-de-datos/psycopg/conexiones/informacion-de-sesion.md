---
titulo: Información de sesión
orden: 70
busqueda:
  - Información de sesión
  - Inspeccionar el servidor
  - Conexiones
plantilla: curso
---

## Explicación

`conn.info` expone metadatos de la conexión y del servidor, como base, usuario, versión, backend y estado de transacción.

## Ejemplo [1] · Inspeccionar el servidor

```python
print(conn.info.dbname, conn.info.server_version)
print(conn.info.transaction_status.name)
```

Consultar `info` no equivale a ejecutar otra consulta.

### Resultado

Nombre de base, versión codificada como entero y `IDLE` si no se ejecutó SQL todavía.

## Para recordar

Consultar `info` no equivale a ejecutar otra consulta.

## Nota

Evitar publicar `conn.info.dsn` u otros datos sensibles.
