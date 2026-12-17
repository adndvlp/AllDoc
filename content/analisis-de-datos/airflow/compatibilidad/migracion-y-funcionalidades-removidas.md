---
titulo: Migración y funcionalidades removidas
orden: 50
busqueda:
  - Migración y funcionalidades removidas
  - Compatibilidad Airflow 2 y 3
  - Preparar una migración desde 2.10
plantilla: curso
---

## Explicación

SubDAGs, SLAs antiguos y acceso a internals requieren alternativas al migrar a Airflow 3.

## Ejemplo [1] · Preparar una migración desde 2.10

1. Inventaría imports, SubDAGs, SLA, schedule y API v1.
2. Sustituye por TaskGroups, Deadline Alerts cuando aplique y API v2.
3. Ejecuta las comprobaciones recomendadas de compatibilidad.
4. Prueba una copia de la metadata DB en staging.

Usa la guía oficial de actualización y un plan de reversión.

### Resultado

Los DAGs migrados se importan y pasan las pruebas de ejecución.

## Para recordar

Valida dependencias y cambios de comportamiento antes de actualizar metadatos.
