---
titulo: Custom Providers y notifiers
orden: 70
busqueda:
  - Custom Providers y notifiers
  - Extensiones y APIs
  - Validar un provider interno
plantilla: curso
---

## Explicación

Un provider empaqueta integraciones y metadatos de descubrimiento; un notifier reutilizable encapsula una acción de notificación.

## Ejemplo [1] · Validar un provider interno

1. Empaqueta el hook/operator/notifier con metadata de provider.
2. Instálalo en un entorno de prueba.
3. Comprueba airflow providers list y ejecuta una tarea de prueba.

Consulta el contrato de provider y BaseNotifier de la versión.

### Resultado

El provider aparece y su integración funciona con los recursos configurados.

## Para recordar

Fija dependencias compatibles y documenta conexiones requeridas.
