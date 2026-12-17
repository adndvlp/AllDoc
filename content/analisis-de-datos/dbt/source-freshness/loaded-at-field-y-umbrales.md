---
titulo: loaded_at_field y umbrales
orden: 20
busqueda:
  - loaded_at_field y umbrales
  - Definir SLA de pedidos (fusionar en sources.yml)
plantilla: curso
---

## Explicación

loaded_at_field identifica el timestamp de carga; warn_after y error_after configuran edades máximas.

## Ejemplo [1] · Definir SLA de pedidos (fusionar en sources.yml)

```yaml
sources:
  - name: shop
    schema: raw
    tables:
      - name: customers
      - name: orders
        config:
          loaded_at_field: updated_at
          freshness:
            warn_after: {count: 24, period: hour}
            error_after: {count: 48, period: hour}
```

Los campos de carga deben reflejar el momento que realmente interesa.

### Resultado

El máximo inicial es 2026-02-01 10:00; si el reloj supera esa fecha por más de 48 horas, ERROR esperado.

## Para recordar

Los campos de carga deben reflejar el momento que realmente interesa.

## Nota

Para simplificar se usa updated_at, no un timestamp separado de ingestión. Verificar zona horaria y versión; Core 1.10 usa config.
