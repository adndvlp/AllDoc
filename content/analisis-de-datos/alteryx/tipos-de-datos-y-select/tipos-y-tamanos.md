---
titulo: Tipos y tamaños
orden: 30
busqueda:
  - Tipos de datos y Select
  - Tipos y tamaños
  - Convertir importes
plantilla: curso
---

## Explicación

Int16/32/64 representan enteros, Double números aproximados, Fixed Decimal decimales de precisión definida; String/V_String y WString/V_WString distinguen longitud y codificación.

## Ejemplo [1] · Convertir importes

1. En pedidos asigna Int32 a order_id y Fixed Decimal con tamaño 12.2 a amount.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

El pedido 101 conserva 100.00 como decimal.

## Para recordar

Un tamaño de texto insuficiente puede truncar valores.

## Nota

Para texto Unicode usa tipos W cuando corresponda.
