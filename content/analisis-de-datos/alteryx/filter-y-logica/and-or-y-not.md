---
titulo: AND, OR y NOT
orden: 30
busqueda:
  - Filter y lógica
  - AND, OR y NOT
  - Seleccionar pedidos relevantes
plantilla: curso
---

## Explicación

AND exige todas las condiciones, OR al menos una, NOT invierte una condición lógica.

## Ejemplo [1] · Seleccionar pedidos relevantes

1. Custom Filter: [status] = "completed" AND ([amount] >= 200 OR [customer_id] = 3).
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

T: 102,103,105,106,108.

## Para recordar

Usa paréntesis para que la intención sea explícita.
