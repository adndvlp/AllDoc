---
titulo: Autenticación y credenciales
orden: 30
busqueda:
  - API key
  - OAuth
  - headers
  - credenciales
plantilla: curso
---

## Explicación

Los conectores gestionan credenciales como anónimo, básico, cuenta organizativa o clave de API según el servicio.

## Ejemplo [1] · Configurar acceso a una API de prueba

1. Usa una API HTTPS autorizada cuya documentación indique una clave en la URL
2. Configura el conector Web y el método Web API si es compatible
3. Cuando corresponda, usa ApiKeyName en Web.Contents para el nombre del parámetro, no para el secreto

La clave se configura en el almacén de credenciales.

### Resultado

Una petición autorizada devuelve datos según el contrato de la API; sin credenciales válidas puede fallar.

## Para recordar

No incrustes contraseñas, tokens o claves reales en código M ni en documentación.

## Nota

El método exacto depende de la API; OAuth personalizado puede requerir un conector específico.
