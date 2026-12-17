---
titulo: SQL
orden: 40
busqueda:
  - SQL Server
  - MySQL
  - PostgreSQL
  - Sql.Database
plantilla: curso
---

## Explicación

Un conector de base de datos permite navegar tablas y vistas con credenciales autorizadas.

## Ejemplo [1] · Importar una tabla de SQL Server

1. Con una base de prueba que tenga dbo.Ventas(id, importe) y filas (1,100),(2,200), elige SQL Server
2. Especifica servidor y base autorizados
3. Selecciona dbo.Ventas en Navegador y transforma

No necesitas escribir una consulta SQL para navegar una tabla.

### Resultado

2 filas si la tabla contiene solo los datos de prueba.

## Para recordar

Usa el conector del motor correcto y permisos de lectura.

## Nota

Requiere servidor, conexión y credenciales reales. MySQL y PostgreSQL usan conectores distintos; disponibilidad según producto.
