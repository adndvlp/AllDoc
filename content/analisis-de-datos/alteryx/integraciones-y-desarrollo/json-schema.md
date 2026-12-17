---
titulo: JSON Schema
orden: 70
busqueda:
  - Integraciones y desarrollo
  - JSON Schema
  - Validar campo obligatorio
plantilla: curso
---

## Explicación

Valida estructuras JSON contra un esquema definido.

## Ejemplo [1] · Validar campo obligatorio

1. Prepara dos payloads {"id":1} y {}; usa esquema {"type":"object","required":["id"],"properties":{"id":{"type":"integer"}}} en JSON Schema.
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

Primer payload válido, segundo inválido según el esquema.

## Para recordar

Distingue JSON válido sintácticamente de JSON que cumple el contrato.

## Nota

Disponibilidad según versión.
