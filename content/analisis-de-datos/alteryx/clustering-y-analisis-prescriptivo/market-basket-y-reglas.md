---
titulo: Market basket y reglas
orden: 30
busqueda:
  - Clustering y análisis prescriptivo
  - Market basket y reglas
  - Buscar productos conjuntos
plantilla: curso
---

## Explicación

MB Affinity, MB Rules y MB Inspect exploran coocurrencias de productos y reglas de asociación.

## Ejemplo [1] · Buscar productos conjuntos

1. Text Input cestas: T1:A,B; T2:A,B; T3:A; T4:C, una fila por artículo; configura MB Rules con soporte mínimo 0.25 y confianza 0.5.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

A→B tiene soporte 0.5 y confianza 2/3 si usa esas definiciones y todas las cestas.

## Para recordar

Soporte, confianza y lift describen asociación, no causalidad.
