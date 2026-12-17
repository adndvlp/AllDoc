---
titulo: Custom Timetable
orden: 50
busqueda:
  - Custom Timetable
  - Extensiones y APIs
  - Diseñar calendario de días hábiles
plantilla: curso
---

## Explicación

Define un calendario propio implementando la interfaz de planificación de Airflow.

## Ejemplo [1] · Diseñar calendario de días hábiles

1. Implementa el contrato Timetable en un módulo importable.
2. Registra la clase mediante el mecanismo de extensión documentado.
3. Prueba un calendario que omita sábados y domingos.
4. Comprueba fechas próximas antes de activar el DAG.

Incluye pruebas de festivos si forman parte de la regla de negocio.

### Resultado

Los runs calculados corresponden al calendario laboral definido.

## Para recordar

Prueba intervalos, zonas horarias y fechas límite antes de registrar el timetable.
