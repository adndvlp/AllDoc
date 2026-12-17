---
titulo: Credenciales y Run As
orden: 50
busqueda:
  - Alteryx Server y automatización
  - Credenciales y Run As
  - Validar ruta compartida
plantilla: curso
---

## Explicación

Las credenciales de ejecución controlan identidad y acceso a archivos/servicios; DCM gestiona conexiones y secretos.

## Ejemplo [1] · Validar ruta compartida

1. Configura un workflow de prueba con un archivo accesible por identidad de ejecución autorizada; ejecútalo en Server.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

Lee el archivo si permisos y ruta son correctos; de otro modo registra error de acceso.

## Para recordar

Prueba con la identidad real del worker, no solo con tu cuenta local.
