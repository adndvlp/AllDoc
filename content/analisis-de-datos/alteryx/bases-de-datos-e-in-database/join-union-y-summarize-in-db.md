---
titulo: Join, Union y Summarize In-DB
orden: 40
busqueda:
  - Bases de datos e In-Database
  - Join, Union y Summarize In-DB
  - Ventas por país
plantilla: curso
---

## Explicación

Realizan combinación y agregación dentro de la base.

## Ejemplo [1] · Ventas por país

1. Conecta clientes y pedidos del mismo origen → Join In-DB por customer_id → Filter In-DB completed → Summarize In-DB por country y suma amount.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

Mexico 600, Spain 150, USA 750.

## Para recordar

Las entradas deben pertenecer a un entorno compatible; evita transferencias innecesarias.
