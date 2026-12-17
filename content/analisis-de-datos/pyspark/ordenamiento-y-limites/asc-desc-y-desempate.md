---
titulo: ASC, DESC y desempate
orden: 20
busqueda:
  - ASC
  - DESC y desempate
  - ordenar fecha e id
  - ordenamiento y limites
plantilla: curso
---

## Explicación

Cada columna puede tener su propia dirección; una clave secundaria resuelve empates.

## Ejemplo [1] · Ordenar fecha e ID

```python
orders.orderBy(F.col("order_date").asc(), F.col("order_id").desc()).select("order_id").show()
```

### Resultado

101, 103, 102, 104, 105, 106.

## Para recordar

Sin desempate único, el orden de los empates puede variar.
