---
titulo: Query Profile, Spark UI y métricas
orden: 80
busqueda:
  - query profile
  - Spark UI
  - execution plan
  - spill
plantilla: curso
---

## Explicación

Query Profile muestra operadores y tiempos SQL; Spark UI ofrece stages, tasks, shuffle y otros indicadores donde esté disponible.

## Ejemplo [1] · Localizar una operación costosa

1. Ejecuta una consulta JOIN con agregación.
2. Abre su perfil de ejecución.
3. Revisa filas de entrada/salida y operadores de mayor duración.

### Resultado

Se identifican puntos para investigar; una consulta pequeña puede no presentar cuellos de botella.

## Para recordar

Empieza por el operador que concentra tiempo o datos.
