---
titulo: DAG, upstream y downstream
orden: 30
busqueda:
  - DAG, upstream y downstream
  - Seguir dependencias de pedidos
plantilla: curso
---

## Explicación

El grafo dirigido acíclico representa qué recursos dependen de otros y permite ejecutarlos en orden.

## Ejemplo [1] · Seguir dependencias de pedidos

```text
source:shop.orders → stg_orders → int_completed_orders → fct_orders → customer_revenue
```

El grafo dirigido acíclico representa qué recursos dependen de otros y permite ejecutarlos en orden.

### Resultado

customer_revenue depende transitivamente de shop.orders.

## Para recordar

Un upstream alimenta al modelo; un downstream lo consume.
