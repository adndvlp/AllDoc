---
titulo: API Server y Task Execution API
orden: 40
busqueda:
  - API Server y Task Execution API
  - Arquitectura y componentes
  - Inspeccionar una ejecución
plantilla: curso
---

## Explicación

Airflow 3 usa un servidor API para la UI y para servicios de ejecución; el Task SDK evita que las tareas dependan directamente de la base de metadatos.

## Ejemplo [1] · Inspeccionar una ejecución

1. Abre Grid en la UI.
2. Abre una instancia y consulta su estado.

En Airflow 2 se denominaba webserver al componente web y la arquitectura era distinta.

### Resultado

Se muestran estado y duración de esa instancia.

## Para recordar

Usa airflow.sdk y APIs públicas, no tablas internas.
