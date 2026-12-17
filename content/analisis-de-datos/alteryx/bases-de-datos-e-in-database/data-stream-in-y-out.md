---
titulo: Data Stream In y Out
orden: 50
busqueda:
  - Bases de datos e In-Database
  - Data Stream In y Out
  - Cruzar tabla local
plantilla: curso
---

## Explicación

Stream In introduce datos locales en una conexión In-DB; Stream Out trae resultados al flujo local.

## Ejemplo [1] · Cruzar tabla local

1. Text Input customer_id=1 → Data Stream In usando conexión de prueba → Join In-DB con pedidos → Data Stream Out.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

2 pedidos (101 y 102).

## Para recordar

Controla permisos, tamaño y vida de las tablas de trabajo.

## Nota

Requiere permisos de creación según configuración.
