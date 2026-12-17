---
titulo: External Access Integrations y Secrets
orden: 50
busqueda:
  - External Access Integrations y Secrets
  - autorizar una api de prueba
plantilla: curso
---

## Explicación

Las integraciones de acceso externo autorizan destinos de red para código ejecutado en Snowflake; Secrets almacenan valores sensibles gestionados.

## Ejemplo [1] · Autorizar una API de prueba

1. Define una network rule de salida para el host permitido.
2. Crea un secret si la API lo requiere y una external access integration.
3. Asocia integración y secret a una UDF/procedimiento autorizado.
4. Ejecuta una solicitud de prueba y verifica que otros destinos no estén permitidos.

### Resultado

Acceso a la API autorizada bajo la configuración; no se muestran credenciales.

## Para recordar

Restringe destinos, roles y secretos; no concedas acceso general a Internet.
