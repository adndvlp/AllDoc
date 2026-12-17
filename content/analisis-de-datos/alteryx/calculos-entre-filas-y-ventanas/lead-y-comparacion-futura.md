---
titulo: LEAD y comparación futura
orden: 90
busqueda:
  - Cálculos entre filas y ventanas
  - LEAD y comparación futura
  - Traer importe siguiente
plantilla: curso
---

## Explicación

Multi-Row Formula accede a la fila siguiente mediante Row+1.

## Ejemplo [1] · Traer importe siguiente

1. Filter completed → Sort order_date,order_id → Multi-Row Formula crea next_amount Double con [Row+1:amount] y Null para fila inexistente.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

101:200; 108:Null.

## Para recordar

Ordena por el criterio que define qué fila es siguiente.
