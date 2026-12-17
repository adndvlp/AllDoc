---
titulo: Escalabilidad, disponibilidad y resiliencia
orden: 50
busqueda:
  - scalability
  - availability
  - resilience
  - backup
  - disaster recovery
plantilla: curso
---

## Explicación

Escalabilidad mantiene servicio al crecer la carga; disponibilidad mide acceso; resiliencia permite recuperarse de fallos. Diseña mecanismos de recuperación y pruebas.

## Ejemplo [1] · Probar recuperación del informe Gold

1. Conserva entradas, código y configuración recuperables.
2. Simula una pérdida de la tabla Gold en un entorno aislado.
3. Reconstrúyela y compara con las métricas esperadas.

### Resultado

Se recuperan los totales de 950 y se mide el tiempo de recuperación.

## Para recordar

No confíes en Time Travel como única estrategia de backup.
