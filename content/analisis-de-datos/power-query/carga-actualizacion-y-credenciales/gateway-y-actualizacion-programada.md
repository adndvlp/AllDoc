---
titulo: Gateway y actualización programada
orden: 50
busqueda:
  - gateway
  - scheduled refresh
  - servicio Power BI
plantilla: curso
---

## Explicación

En Power BI Service un gateway puede conectar un modelo con orígenes que el servicio no alcanza directamente; la actualización programada ejecuta refrescos periódicos.

## Ejemplo [1] · Configurar una actualización de SQL local

1. Publica un modelo de prueba con datos de un SQL Server local autorizado
2. En la configuración del modelo semántico asigna un gateway y credenciales válidas
3. Ejecuta Actualizar ahora y revisa el historial antes de programar horarios

Requiere gateway accesible, permisos y configuración del servicio.

### Resultado

La actualización de prueba figura como correcta y refleja los datos vigentes si todos los requisitos se cumplen.

## Para recordar

Publicar un informe no garantiza que el servicio pueda leer el origen.
