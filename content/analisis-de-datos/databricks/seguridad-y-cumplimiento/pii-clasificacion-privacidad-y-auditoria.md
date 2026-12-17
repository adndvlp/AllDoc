---
titulo: PII, clasificación, privacidad y auditoría
orden: 60
busqueda:
  - PII
  - GDPR
  - anonymization
  - data classification
  - audit
plantilla: curso
---

## Explicación

PII identifica datos personales; clasificación, minimización, masking y auditoría ayudan a protegerlos. Las obligaciones de retención y eliminación dependen de política y normativa.

## Ejemplo [1] · Crear un conjunto sin nombres para análisis

```sql
SELECT country,COUNT(*) AS clientes FROM customers GROUP BY country ORDER BY country;
```

### Resultado

MX=2, US=2, NULL=1; el resultado no contiene nombres.

## Para recordar

Enmascarar una consulta no elimina el dato subyacente.

## Nota

Un agregado pequeño puede seguir permitiendo la reidentificación; aplica reglas de privacidad adicionales en producción.
