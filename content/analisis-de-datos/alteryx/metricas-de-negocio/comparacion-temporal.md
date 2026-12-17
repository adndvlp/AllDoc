---
titulo: Comparación temporal
orden: 40
busqueda:
  - Métricas de negocio
  - Comparación temporal
  - Variación mensual
plantilla: curso
---

## Explicación

Agrupa por periodo y compara con el periodo anterior usando Multi-Row Formula.

## Ejemplo [1] · Variación mensual

1. Filter completed → Formula year_month → Summarize por year_month Sum amount → Sort year_month → Multi-Row Formula resta [Row-1:total] del total actual.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

Agosto 600; septiembre 900; diferencia septiembre +300.

## Para recordar

Ordena por periodo y completa los periodos faltantes si son relevantes.
