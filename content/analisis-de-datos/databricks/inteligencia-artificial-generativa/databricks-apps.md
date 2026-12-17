---
titulo: Databricks Apps
orden: 80
busqueda:
  - Databricks Apps
  - app deployment
  - application resources
plantilla: curso
---

## Explicación

Databricks Apps permite desplegar aplicaciones que usan recursos y datos autorizados de la plataforma. La identidad de la aplicación y del usuario determinan permisos según configuración.

## Ejemplo [1] · Publicar una app de métricas

1. Crea una app de prueba con una interfaz para ventas completadas.
2. Asocia el warehouse y configura acceso mínimo a la tabla.
3. Despliega y prueba como usuario autorizado.

### Resultado

La app muestra 950 para el dataset de referencia; un usuario sin permisos no obtiene acceso no autorizado.

## Para recordar

No delegues privilegios de escritura innecesarios a una app de consulta.
