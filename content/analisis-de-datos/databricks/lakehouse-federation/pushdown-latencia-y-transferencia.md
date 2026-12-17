---
titulo: Pushdown, latencia y transferencia
orden: 30
busqueda:
  - query pushdown
  - latency
  - external query
  - performance
plantilla: curso
---

## Explicación

Pushdown delega operaciones compatibles al origen. Otras operaciones pueden ejecutarse en Databricks y transferir más filas.

## Ejemplo [1] · Comprobar un filtro federado

1. Ejecuta una consulta con filtro selectivo sobre una tabla extranjera autorizada.
2. Abre EXPLAIN y Query Profile cuando estén disponibles.
3. Comprueba filtros remotos y volumen transferido.

### Resultado

Se observa qué parte ejecutó el origen y qué parte Databricks.

## Para recordar

No presupongas que todo filtro o JOIN se delega.
