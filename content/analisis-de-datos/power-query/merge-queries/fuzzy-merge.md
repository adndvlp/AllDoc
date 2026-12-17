---
titulo: Fuzzy Merge
orden: 90
busqueda:
  - Fuzzy Matching
  - combinar aproximado
  - similitud
plantilla: curso
---

## Explicación

La unión aproximada busca similitud textual cuando no existe una coincidencia exacta.

## Ejemplo [1] · Comparar nombres de catálogos

1. Crea A con nombre = Ana y B con nombre = ANA, usando dos consultas en blanco
2. Combinar consultas, selecciona nombre de ambas y activa coincidencia aproximada
3. Configura ignorar mayúsculas y limita coincidencias a 1

Revisa el resultado antes de aceptarlo.

### Resultado

Una coincidencia esperada Ana–ANA.

## Para recordar

No es adecuada para claves de identidad sin validación humana.

## Nota

La disponibilidad y las opciones dependen del entorno; una coincidencia aproximada no demuestra identidad.
