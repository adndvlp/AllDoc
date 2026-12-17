---
titulo: Remote logging
orden: 50
busqueda:
  - Remote logging
  - Observabilidad y diagnóstico
  - Verificar logs de un worker efímero
plantilla: curso
---

## Explicación

Permite conservar logs fuera de workers efímeros en almacenamiento remoto o servicios de logging.

## Ejemplo [1] · Verificar logs de un worker efímero

1. Configura remote_logging y destino remoto con permisos de escritura y lectura.
2. Ejecuta un DAG en un worker efímero.
3. Tras su salida, abre sus logs desde la UI.

Requiere provider y destino real; no uses rutas locales como almacenamiento remoto.

### Resultado

Los logs siguen recuperables si se escribieron correctamente en el backend.

## Para recordar

El log debe seguir disponible cuando desaparece el pod.
