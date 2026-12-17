---
titulo: NULL, COALESCE, NULLIF y CASE
orden: 50
busqueda:
  - IS NULL
  - IS NOT NULL
  - coalesce
  - nullif
  - case when
plantilla: curso
---

## Explicación

NULL representa un valor ausente o desconocido. COALESCE elige el primer valor no nulo, NULLIF devuelve NULL ante igualdad y CASE clasifica por condiciones.

## Ejemplo [1] · Clasificar el país de cada cliente

```sql
SELECT customer_id, COALESCE(country, 'Unknown') AS pais,
 CASE WHEN country IS NULL THEN 'pendiente' ELSE 'registrado' END AS calidad
FROM customers ORDER BY customer_id;
```

### Resultado

Cliente 5 tiene Unknown y pendiente; los demás conservan país y registrado.

## Para recordar

NULL no es cero ni cadena vacía.
