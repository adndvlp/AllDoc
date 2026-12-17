---
titulo: Orquestación y seguridad
orden: 40
busqueda:
  - Orquestación y seguridad
  - diseñar una ejecución diaria
  - despliegue y ecosistema
plantilla: curso
---

## Explicación

Airflow u otro orquestador programa dependencias, reintentos y monitoreo; Spark ejecuta transformaciones. Autenticación y permisos controlan acceso a recursos.

## Ejemplo [1] · Diseñar una ejecución diaria

1. crear una tarea spark-submit con fecha de proceso
2. asignar identidad con mínimo privilegio
3. guardar salida por fecha
4. comprobar recuentos
5. configurar reintentos y alertas.

### Resultado

Un DAG externo ejecuta y monitorea el job; repetir la fecha no duplica datos si el job es idempotente.

## Para recordar

No guardes contraseñas en notebooks ni argumentos visibles de logs.

## Nota

Airflow, catálogos externos y servicios cloud requieren instalación y permisos propios.
