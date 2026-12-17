---
titulo: JDBC, ODBC y SQLAlchemy
orden: 30
busqueda:
  - JDBC, ODBC y SQLAlchemy
  - conectar un cliente de bi
plantilla: curso
---

## Explicación

JDBC/ODBC permiten acceso desde Java, BI u otros clientes; SQLAlchemy usa un dialecto Snowflake sobre el conector Python.

## Ejemplo [1] · Conectar un cliente de BI

1. Instala el controlador JDBC u ODBC compatible cuando sea necesario.
2. Crea una conexión con cuenta, warehouse, base, esquema y autenticación autorizada.
3. Prueba SELECT COUNT(*) FROM ORDERS.
4. Para SQLAlchemy instala snowflake-sqlalchemy y configura su URL de conexión de forma segura.

### Resultado

Conteo 8 desde el cliente conectado al laboratorio.

## Para recordar

Configura cuenta, rol, warehouse y autenticación en cada cliente.

## Nota

Requiere software y conexión externos.
