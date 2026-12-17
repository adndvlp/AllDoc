---
titulo: Valores nulos y condicionales
orden: 10
busqueda:
  - Valores nulos y condicionales
  - buscar clientes sin país
  - nulos y condicionales
plantilla: curso
---

## Explicación

NULL representa un valor ausente; usa `isNull()` e `isNotNull()` para detectarlo y funciones condicionales para tratarlo.

## Ejemplo [1] · Buscar clientes sin país

```python
customers.where(F.col("country").isNull()).select("customer_id").show()
```

### Resultado

4\.

## Para recordar

Comparar con == None no sustituye isNull.
