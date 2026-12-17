---
titulo: Reglas de negocio y regresión
orden: 30
busqueda:
  - Reglas de negocio y regresión
  - verificar no duplicación de claves
  - testing y depuracion
plantilla: curso
---

## Explicación

Una prueba de regresión protege comportamientos acordados frente a cambios; una validación de datos comprueba condiciones sobre una ejecución.

## Ejemplo [1] · Verificar no duplicación de claves

```python
assert orders.count() == orders.select("order_id").distinct().count()
assert orders.filter(F.col("customer_id").isNull()).count() == 0
```

### Resultado

Ambas aserciones pasan para los datos preparados.

## Para recordar

Separa una condición válida de una expectativa accidental del dataset.
