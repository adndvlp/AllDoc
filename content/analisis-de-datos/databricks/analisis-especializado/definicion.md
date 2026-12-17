---
titulo: Análisis especializado
orden: 10
busqueda:
  - advanced analytics
  - geospatial
  - time series
  - unstructured data
plantilla: curso
---

## Explicación

Databricks admite análisis estadístico, geoespacial, temporal y de datos no estructurados con funciones y servicios especializados. Selecciona el tipo y motor adecuados.

## Ejemplo [1] · Calcular un resumen estadístico

```sql
SELECT MIN(amount),MAX(amount),AVG(amount) FROM orders;
```

### Resultado

70.00, 300.00, 146.25.

## Para recordar

No asumas que todas las funciones están disponibles en todos los entornos.
