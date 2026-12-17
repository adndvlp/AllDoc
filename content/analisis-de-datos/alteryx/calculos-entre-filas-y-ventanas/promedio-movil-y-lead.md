---
titulo: Promedio móvil y LEAD
orden: 60
busqueda:
  - Cálculos entre filas y ventanas
  - Promedio móvil y LEAD
  - Promedio de dos pedidos
plantilla: curso
---

## Explicación

Multi-Row Formula puede usar varias filas vecinas, por ejemplo para promedios móviles o el valor siguiente.

## Ejemplo [1] · Promedio de dos pedidos

1. Filter completed → Sort cronológico → Multi-Row Formula con 1 fila vecina, Null fuera del grupo, expresión IF IsNull([Row-1:amount]) THEN [amount] ELSE ([amount]+[Row-1:amount])/2 ENDIF.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

Primer promedio 100; segundo 150; tercero 250.

## Para recordar

Decide qué hacer con los bordes de la ventana.
