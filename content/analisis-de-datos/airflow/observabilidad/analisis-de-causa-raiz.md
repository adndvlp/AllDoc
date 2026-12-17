---
titulo: Análisis de causa raíz
orden: 60
busqueda:
  - Análisis de causa raíz
  - Observabilidad y diagnóstico
  - Investigar una carga fallida
plantilla: curso
---

## Explicación

Investiga el primer fallo causal, la entrada usada, el intento, los cambios recientes y los efectos secundarios antes de reejecutar.

## Ejemplo [1] · Investigar una carga fallida

1. Identifica el primer task_id failed.
2. Consulta su log y la versión del DAG.
3. Comprueba si escribió datos parcialmente.
4. Corrige la causa y reejecuta el lote de forma idempotente.

Documenta el run_id, el fallo, la corrección y la validación final.

### Resultado

Se obtiene una explicación verificable y una recuperación controlada.

## Para recordar

Reintentar sin entender el fallo puede duplicar efectos.
