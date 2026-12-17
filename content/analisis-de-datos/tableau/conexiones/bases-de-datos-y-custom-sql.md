---
titulo: Bases de datos y Custom SQL
orden: 30
busqueda:
  - MySQL
  - PostgreSQL
  - SQL Server
  - custom SQL
plantilla: curso
---

## Explicación

Un conector SQL consulta tablas o una consulta personalizada del motor remoto.

## Ejemplo [1] · Leer solo pedidos completados

1. Si cargaste ventas en una tabla SQL, conecta al servidor con el driver y credenciales
2. elige New Custom SQL. Fórmula SQL: SELECT * FROM ventas WHERE Estado = 'Completado'

### Resultado

Siete líneas, ventas 1700.

## Para recordar

Usa el dialecto del motor, no fórmulas de Tableau, dentro de Custom SQL.

## Nota

Requiere conector compatible, tabla cargada y permisos; Tableau puede envolver la consulta.
