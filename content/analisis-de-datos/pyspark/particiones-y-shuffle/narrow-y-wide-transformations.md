---
titulo: Narrow y wide transformations
orden: 30
busqueda:
  - Narrow y wide transformations
  - comparar filtro y agregación
  - particiones y shuffle
plantilla: curso
---

## Explicación

Las transformaciones narrow dependen de pocas particiones de entrada, como filter; las wide necesitan redistribución, como groupBy global.

## Ejemplo [1] · Comparar filtro y agregación

```python
orders.filter("amount > 100").explain()
orders.groupBy("customer_id").count().explain()
```

### Resultado

El segundo plan normalmente contiene Exchange; el primero no necesita intercambio.

## Para recordar

Shuffle implica tráfico, serialización y posible disco.
