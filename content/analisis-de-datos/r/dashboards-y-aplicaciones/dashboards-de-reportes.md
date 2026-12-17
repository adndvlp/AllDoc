---
titulo: Dashboards de reportes
orden: 30
busqueda:
  - dashboard
  - flexdashboard
  - Quarto
  - KPI
plantilla: curso
---

## Explicación

Quarto dashboards y flexdashboard organizan tablas, gráficos e indicadores en una interfaz de reporte.

## Ejemplo [1] · Preparar un indicador para un dashboard

```r probar
tibble::tibble(indicador = "Ingresos completados", valor = sum(pedidos$monto[pedidos$estado == "completado"]))
```

Este resultado puede alimentar una tarjeta o tabla del dashboard.

### Resultado

Una fila con indicador Ingresos completados y valor 750.

## Para recordar

Un dashboard estático no necesita un servidor Shiny; uno reactivo puede necesitarlo.

## Nota

El layout requiere un documento Quarto con format dashboard o flexdashboard instalado; no se crea el dashboard completo con este código.
