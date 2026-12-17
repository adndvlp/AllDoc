---
titulo: Validaciones
orden: 40
busqueda:
  - Validaciones
  - validar importes y claves
  - valores unicos y calidad
plantilla: curso
---

## Explicación

Comprueba nulos, rangos, unicidad y referencias entre tablas como reglas separadas.

## Ejemplo [1] · Validar importes y claves

```python
print(orders.where(F.col("amount")<=0).count())
print(orders.join(customers,"customer_id","left_anti").count())
```

### Resultado

0 importes no positivos y 0 pedidos huérfanos.

## Para recordar

Un esquema describe tipos, no garantiza toda la calidad de negocio.

## Nota

`left_anti` conserva claves sin coincidencia; se explica en JOIN.
