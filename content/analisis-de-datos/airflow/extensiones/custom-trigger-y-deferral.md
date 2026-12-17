---
titulo: Custom Trigger y deferral
orden: 40
busqueda:
  - Custom Trigger y deferral
  - Extensiones y APIs
  - Diseñar una espera reutilizable
plantilla: curso
---

## Explicación

Un trigger personalizado ejecuta espera asíncrona y emite eventos que reanudan una tarea diferida.

## Ejemplo [1] · Diseñar una espera reutilizable

1. Crea una clase BaseTrigger con serialize() y run() asíncrono que emita TriggerEvent.
2. Instálala en scheduler, worker y triggerer.
3. En un operator compatible usa defer() y un método de reanudación.
4. Prueba que la tarea pase de deferred a success.

Consulta el contrato de BaseTrigger en la versión instalada; no es una función async arbitraria.

### Resultado

El worker se libera durante la espera y la tarea se reanuda tras el evento.

## Para recordar

Usa clases serializables e I/O no bloqueante; el triggerer debe poder importarlas.
