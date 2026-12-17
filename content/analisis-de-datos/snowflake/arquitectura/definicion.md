---
titulo: Arquitectura
orden: 10
busqueda:
  - Arquitectura
  - Definición
  - reconocer las tres capas
plantilla: curso
---

## Explicación

Snowflake separa los datos persistentes, el cómputo y los servicios de control para que puedan administrarse independientemente.

## Ejemplo [1] · Reconocer las tres capas

1. Una tienda carga ORDERS al almacenamiento.
2. Un warehouse ejecuta el informe de ventas.
3. Cloud Services autentica, resuelve metadatos y coordina la consulta.

### Resultado

Se distinguen almacenamiento, procesamiento y coordinación.

## Para recordar

Guardar datos no equivale a ejecutar consultas.
