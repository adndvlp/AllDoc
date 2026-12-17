---
titulo: Deduplicación y validaciones
orden: 70
busqueda:
  - Deduplicación y validaciones
  - elegir un lead por correo
plantilla: curso
---

## Explicación

La calidad de datos comprueba unicidad, campos obligatorios, relaciones, valores permitidos y consistencia de métricas.

## Ejemplo [1] · Elegir un lead por correo

```sql
SELECT LEAD_ID,EMAIL FROM LEADS WHERE EMAIL IS NOT NULL QUALIFY ROW_NUMBER() OVER(PARTITION BY EMAIL ORDER BY LEAD_ID DESC)=1 ORDER BY LEAD_ID;
```

### Resultado

2:ana@example.com y 3:luis@example.com.

## Para recordar

No uses DISTINCT para ocultar una multiplicación de filas por JOIN.
