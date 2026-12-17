---
titulo: Rangos de fechas
orden: 50
busqueda:
  - Rangos de fechas
  - obtener compras completadas de febrero
plantilla: curso
---

## Explicación

Los filtros semiabiertos incluyen el comienzo y excluyen el inicio del periodo siguiente.

## Ejemplo [1] · Obtener compras completadas de febrero

```sql
SELECT SUM(AMOUNT) FROM ORDERS WHERE STATUS='completed' AND ORDER_DATE>='2026-02-01' AND ORDER_DATE<'2026-03-01';
```

### Resultado

600\.

## Para recordar

Evita BETWEEN con el último día si hay horas.
