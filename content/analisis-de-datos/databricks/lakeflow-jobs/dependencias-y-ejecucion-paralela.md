---
titulo: Dependencias y ejecución paralela
orden: 20
busqueda:
  - depends on
  - DAG
  - parallel
  - task dependency
plantilla: curso
---

## Explicación

Una tarea puede depender de otras. Las tareas independientes pueden ejecutarse en paralelo si existen recursos.

## Ejemplo [1] · Orquestar Bronze, Silver y Gold

1. Añade tareas bronze, silver y gold.
2. Configura silver dependiendo de bronze y gold dependiendo de silver.
3. Ejecuta el job y abre su DAG.

### Resultado

Las tres tareas se ejecutan en ese orden si terminan correctamente.

## Para recordar

Las dependencias definen qué debe terminar antes de empezar.
