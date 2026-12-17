---
titulo: Fuzzy Match
orden: 50
busqueda:
  - Union y otras combinaciones
  - Fuzzy Match
  - Revisar nombres similares
plantilla: curso
---

## Explicación

Detecta coincidencias textuales aproximadas con reglas y umbrales configurables.

## Ejemplo [1] · Revisar nombres similares

1. Text Input id/name: 1,Ana Garcia; 2,Ana García; 3,Luis Perez. Fuzzy Match en modo purge, ID id, campo name y estilo de nombres; revisa pares.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

El par 1/2 es candidato a revisar según umbral y normalización; no se garantiza una puntuación exacta.

## Para recordar

Una coincidencia sugerida requiere validación, no es identidad probada.
