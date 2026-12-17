---
titulo: Exposures
orden: 50
busqueda:
  - Exposures
  - Registrar un reporte (models/exposures.yml)
plantilla: curso
---

## Explicación

Describen consumidores externos, por ejemplo dashboards, y sus dependencias.

## Ejemplo [1] · Registrar un reporte (models/exposures.yml)

```yaml
exposures:
  - name: sales_dashboard
    type: dashboard
    maturity: medium
    depends_on:
      - ref('customer_revenue')
    owner:
      name: Analytics
      email: analytics@example.com
```

Una exposure no ejecuta el dashboard.

### Resultado

El DAG incorpora sales_dashboard como consumidor de customer_revenue; el correo es ficticio.

## Para recordar

Una exposure no ejecuta el dashboard.
