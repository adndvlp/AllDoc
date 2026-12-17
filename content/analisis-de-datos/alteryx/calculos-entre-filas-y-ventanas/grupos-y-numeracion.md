---
titulo: Grupos y numeración
orden: 30
busqueda:
  - Cálculos entre filas y ventanas
  - Grupos y numeración
  - Numerar pedidos por cliente
plantilla: curso
---

## Explicación

Group By en Multi-Row Formula o Running Total reinicia cálculos por grupo; Record ID numera globalmente.

## Ejemplo [1] · Numerar pedidos por cliente

1. Sort customer_id,order_date,order_id; Multi-Row Formula crea seq Int32, Group By customer_id, fila inexistente Null, expresión IF IsNull([Row-1:seq]) THEN 1 ELSE [Row-1:seq]+1 ENDIF.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

Cliente 1: 101=1,102=2; cliente 4:106=1,108=2.

## Para recordar

Equivale al concepto de PARTITION BY, no a Summarize.
