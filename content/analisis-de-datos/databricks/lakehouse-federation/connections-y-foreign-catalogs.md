---
titulo: Connections y foreign catalogs
orden: 20
busqueda:
  - CREATE CONNECTION
  - CREATE FOREIGN CATALOG
  - PostgreSQL
  - MySQL
  - SQL Server
  - Snowflake
plantilla: curso
---

## Explicación

CREATE CONNECTION registra una conexión; CREATE FOREIGN CATALOG expone un catálogo externo gobernado. Opciones y permisos dependen del tipo de fuente.

## Ejemplo [1] · Registrar una conexión de prueba

1. En Catalog Explorer crea una connection a PostgreSQL con credenciales autorizadas.
2. Crea el foreign catalog que represente la base remota.
3. Concede acceso de lectura y consulta una tabla registrada.

### Resultado

La tabla remota se resuelve como catálogo.esquema.tabla cuando la conexión funciona.

## Para recordar

No publiques credenciales de conexión en el código de ejemplo.
