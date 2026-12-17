---
titulo: Limpieza, validación y enriquecimiento
orden: 30
busqueda:
  - data cleaning
  - dedup
  - enrichment
  - quarantine
plantilla: curso
---

## Explicación

Silver corrige tipos, valida reglas y relaciona datos con dimensiones. El enriquecimiento añade atributos de otras fuentes sin perder la granularidad prevista.

## Ejemplo [1] · Enriquecer pedidos con país

```sql
CREATE OR REPLACE TABLE lab_enriched AS SELECT o.*, c.country FROM orders o LEFT JOIN customers c USING(customer_id);
SELECT COUNT(*) FROM lab_enriched;
```

### Resultado

8, porque customers tiene una fila por customer_id en el dataset.

## Para recordar

Valida el grano antes y después de un JOIN.
