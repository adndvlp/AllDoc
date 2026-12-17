---
titulo: Spill, GC y OOM
orden: 30
busqueda:
  - Spill
  - GC y OOM
  - diagnosticar una agregación lenta
  - recursos y observabilidad
plantilla: curso
---

## Explicación

Spill usa disco cuando estructuras de ejecución exceden memoria disponible; garbage collection recupera objetos JVM; OOM indica memoria insuficiente en un proceso.

## Ejemplo [1] · Diagnosticar una agregación lenta

1. ejecutar una agregación
2. abrir Spark UI > Stages > etapa lenta
3. revisar Peak Execution Memory, Spill y GC Time.

### Resultado

Se identifican métricas del stage; los datos pequeños pueden mostrar spill cero.

## Para recordar

Identifica si falla driver, executor o Python worker antes de ajustar.
