---
titulo: Count Distinct y Count Non Null
orden: 30
busqueda:
  - Summarize y agregaciones
  - Count Distinct y Count Non Null
  - Contar clientes activos
plantilla: curso
---

## Explicación

Count Distinct cuenta valores distintos; Count Non Null ignora nulos. Para contar valores distintos sin nulos usa Count Distinct Non Null cuando esté disponible.

## Ejemplo [1] · Contar clientes activos

1. Filter completed → Summarize customer_id, Count Distinct.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

4 clientes distintos.

## Para recordar

Una fila repetida no equivale a un cliente nuevo.
