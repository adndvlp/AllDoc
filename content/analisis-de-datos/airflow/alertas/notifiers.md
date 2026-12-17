---
titulo: Notifiers
orden: 30
busqueda:
  - Notifiers
  - Callbacks, notificaciones y alertas
  - Configurar alertas de Slack
plantilla: curso
---

## Explicación

Encapsulan la entrega de mensajes a un destino, como Slack o correo, mediante una integración.

## Ejemplo [1] · Configurar alertas de Slack

1. Instala el provider slack compatible.
2. Crea una conexión Slack de prueba.
3. Usa su notifier documentado como on_failure_callback.
4. Ejecuta una tarea que lance una excepción.

Es un procedimiento condicionado a un servicio externo real.

### Resultado

Se entrega una alerta al canal configurado si la integración tiene permisos.

## Para recordar

No incluyas tokens en el DAG.
