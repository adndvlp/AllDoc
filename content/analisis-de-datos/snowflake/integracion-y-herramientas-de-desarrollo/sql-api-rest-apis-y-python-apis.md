---
titulo: SQL API, REST APIs y Python APIs
orden: 40
busqueda:
  - SQL API, REST APIs y Python APIs
  - consultar mediante sql api
plantilla: curso
---

## Explicación

SQL API recibe sentencias mediante HTTP; las REST/Python APIs de recursos permiten administrar objetos y servicios soportados.

## Ejemplo [1] · Consultar mediante SQL API

1. Configura autenticación soportada para SQL API.
2. Envía POST a /api/v2/statements con statement SELECT COUNT(*) FROM ALLDOC_LAB.PRACTICE.ORDERS y contexto autorizado.
3. Consulta el estado con el handle cuando no termine en la respuesta inicial.
4. Recupera particiones adicionales si existen.

### Resultado

Respuesta JSON de una consulta exitosa con valor 8; los handles y estados dependen de la ejecución.

## Para recordar

Distingue ejecutar SQL de gestionar recursos; respeta tokens, estados asíncronos y paginación.

## Nota

Requiere endpoint real, token autorizado y cliente HTTP.
