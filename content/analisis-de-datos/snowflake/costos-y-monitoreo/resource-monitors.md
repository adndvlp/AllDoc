---
titulo: Resource Monitors
orden: 20
busqueda:
  - Resource Monitors
  - diseñar un límite para laboratorio
plantilla: curso
---

## Explicación

Un resource monitor vigila créditos de warehouses y permite notificar o suspender según umbrales.

## Ejemplo [1] · Diseñar un límite para laboratorio

1. Un administrador crea un monitor con cuota mensual de prueba y umbrales de aviso/suspensión.
2. Lo asigna a ALLDOC_WH si es exclusivo del laboratorio.
3. Revisa el consumo y las notificaciones.

### Resultado

Monitor vinculado a ese warehouse y acciones configuradas; no se afecta producción.

## Para recordar

No cubre todos los servicios serverless ni impone un límite exacto de gasto total.

## Nota

Requiere permisos de administración.
