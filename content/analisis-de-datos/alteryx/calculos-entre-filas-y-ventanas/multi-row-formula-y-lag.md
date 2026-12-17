---
titulo: Multi-Row Formula y LAG
orden: 20
busqueda:
  - Cálculos entre filas y ventanas
  - Multi-Row Formula y LAG
  - Venta anterior
plantilla: curso
---

## Explicación

Las referencias [Row-1:campo] y [Row+1:campo] acceden a filas vecinas.

## Ejemplo [1] · Venta anterior

1. Filter completed → Sort order_date,order_id → Multi-Row Formula crea previous_amount Double con [Row-1:amount]; filas inexistentes Null.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

101 Null; 102 100; 103 200; 105 300; 106 150; 108 400.

## Para recordar

Configura el valor para filas inexistentes; no cruces grupos accidentalmente.
