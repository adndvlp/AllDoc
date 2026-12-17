---
titulo: Tasa de cancelación
orden: 40
busqueda:
  - cancel rate
  - conditional aggregation
plantilla: curso
---

## Explicación

Divide pedidos cancelados entre pedidos totales, sin duplicar líneas.

## Ejemplo [1] · Medir cancelaciones

1. Fórmula agregada COUNTD(IF [Estado]='Cancelado' THEN [Pedido] END)/COUNTD([Pedido])
2. formato Percentage.

### Resultado

14.29% (1 de 7).

## Para recordar

Numerador y denominador deben usar la misma entidad.
