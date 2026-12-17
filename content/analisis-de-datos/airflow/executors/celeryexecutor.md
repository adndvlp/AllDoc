---
titulo: CeleryExecutor
orden: 30
busqueda:
  - CeleryExecutor
  - Executors y workers
  - Comprobar un worker Celery
plantilla: curso
---

## Explicación

Distribuye trabajo a workers mediante Celery y un broker de mensajes.

## Ejemplo [1] · Comprobar un worker Celery

1. Despliega broker Redis o RabbitMQ, base de metadatos y provider celery.
2. Configura CeleryExecutor y arranca workers.
3. Lanza un DAG de prueba y revisa la cola y logs del worker.

Usa el procedimiento de despliegue oficial y conexiones protegidas.

### Resultado

Las tareas se ejecutan en workers que consumen su cola.

## Para recordar

Todos los workers deben tener código y dependencias compatibles.
