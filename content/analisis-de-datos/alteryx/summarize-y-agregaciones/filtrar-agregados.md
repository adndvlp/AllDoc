---
titulo: Filtrar agregados
orden: 90
busqueda:
  - Summarize y agregaciones
  - Filtrar agregados
  - Clientes con al menos 2 pedidos completados
plantilla: curso
---

## Explicación

Filter después de Summarize equivale a la lógica de HAVING en SQL.

## Ejemplo [1] · Clientes con al menos 2 pedidos completados

1. Filter completed → Summarize customer_id Group By y Count → Filter Count >= 2.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

Clientes 1 y 4, ambos con 2 pedidos.

## Para recordar

Antes de agregar filtras pedidos; después filtras grupos.
