---
titulo: Estrategias de JOIN y hints
orden: 20
busqueda:
  - Estrategias de JOIN y hints
  - difundir tabla de clientes
  - planes y optimizacion
plantilla: curso
---

## Explicación

Spark puede elegir broadcast hash join, sort-merge join o shuffled hash join. `broadcast()` y hints orientan el optimizador.

## Ejemplo [1] · Difundir tabla de clientes

```python
orders.join(F.broadcast(customers),"customer_id").explain()
```

### Resultado

Normalmente BroadcastHashJoin para esta unión equi-join pequeña.

## Para recordar

Broadcast solo es razonable para un lado que cabe en memoria; un hint no es garantía absoluta.
