---
titulo: Conexiones SQL y ODBC
orden: 80
busqueda:
  - Entrada y salida
  - Conexiones SQL y ODBC
  - Consultar pedidos
plantilla: curso
---

## Explicación

Input Data puede usar una conexión a una base y leer una tabla o una consulta.

## Ejemplo [1] · Consultar pedidos

1. En una base de prueba crea pedidos con el esquema compartido. Conecta mediante un driver compatible y usa SELECT order_id, amount FROM pedidos.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

8 filas con dos columnas.

## Para recordar

Configura driver, acceso y tipos antes de ejecutar.

## Nota

Requiere base y driver compatibles; no guardar contraseñas en el workflow.
