---
titulo: Tasas y porcentajes
orden: 20
busqueda:
  - Métricas de negocio
  - Tasas y porcentajes
  - Tasa de finalización
plantilla: curso
---

## Explicación

Un porcentaje divide un subconjunto por una población comparable.

## Ejemplo [1] · Tasa de finalización

1. Formula flag=IIF([status]="completed",1,0); Summarize Sum flag y Count; Formula 100.0*[Sum_flag]/[Count] usando nombres reales de salida.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

75%.

## Para recordar

No filtres el denominador antes de contar si quieres una tasa global.
