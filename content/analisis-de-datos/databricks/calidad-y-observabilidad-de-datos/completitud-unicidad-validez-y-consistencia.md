---
titulo: Completitud, unicidad, validez y consistencia
orden: 20
busqueda:
  - completeness
  - uniqueness
  - validity
  - consistency
plantilla: curso
---

## Explicación

Completitud mide campos presentes, unicidad claves no repetidas, validez reglas de dominio y consistencia relaciones entre datos.

## Ejemplo [1] · Medir calidad de clientes

```sql
SELECT COUNT(*) AS filas,COUNT_IF(country IS NULL) AS sin_pais,COUNT(DISTINCT customer_id) AS ids FROM customers;
```

### Resultado

5 filas, 1 sin país, 5 IDs distintos.

## Para recordar

Define qué campos deben ser obligatorios; no todos los NULL son errores.
