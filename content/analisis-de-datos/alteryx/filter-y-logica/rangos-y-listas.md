---
titulo: Rangos y listas
orden: 40
busqueda:
  - Filter y lógica
  - Rangos y listas
  - Filtrar un rango y varios clientes
plantilla: curso
---

## Explicación

Combina comparaciones para un rango; IN compara con una lista de alternativas.

## Ejemplo [1] · Filtrar un rango y varios clientes

1. Custom Filter: [amount] >= 100 AND [amount] <= 300 AND [customer_id] IN (1, 2).
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

T: 101,102,103,104.

## Para recordar

Los extremos incluidos requieren >= y <=.
