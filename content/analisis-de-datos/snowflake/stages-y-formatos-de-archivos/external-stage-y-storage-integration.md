---
titulo: External Stage y Storage Integration
orden: 30
busqueda:
  - External Stage y Storage Integration
  - conectar un bucket de pruebas
plantilla: curso
---

## Explicación

Una storage integration permite a Snowflake acceder a ubicaciones cloud autorizadas sin guardar claves de nube en SQL de cada stage.

## Ejemplo [1] · Conectar un bucket de pruebas

1. Un administrador crea la storage integration para el proveedor y prefijo permitido.
2. Configura la confianza y permisos cloud según DESCRIBE INTEGRATION.
3. Crea un external stage con URL y STORAGE_INTEGRATION.
4. Ejecuta LIST sobre el stage.

### Resultado

Archivos del prefijo autorizado; los demás quedan fuera de alcance.

## Para recordar

Restringe ubicaciones y configura confianza IAM con el proveedor.

## Nota

Necesita infraestructura externa.
