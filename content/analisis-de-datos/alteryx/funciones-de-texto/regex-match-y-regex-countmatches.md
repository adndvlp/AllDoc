---
titulo: REGEX_Match y REGEX_CountMatches
orden: 80
busqueda:
  - Funciones de texto
  - REGEX_Match y REGEX_CountMatches
  - Validar código
plantilla: curso
---

## Explicación

REGEX_Match valida una expresión y REGEX_CountMatches cuenta coincidencias del patrón.

## Ejemplo [1] · Validar código

1. Text Input code=MX-123; Formula con REGEX_Match([code],"^[A-Z]{2}-[0-9]{3}$") y REGEX_CountMatches([code],"[0-9]").
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

True y 3.

## Para recordar

Usa anclas para exigir coincidencia del texto completo.
