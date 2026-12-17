---
titulo: RegEx en expresiones
orden: 60
busqueda:
  - Funciones de texto
  - RegEx en expresiones
  - Extraer dígitos
plantilla: curso
---

## Explicación

REGEX_Match comprueba un patrón, REGEX_Replace sustituye coincidencias y REGEX_CountMatches las cuenta.

## Ejemplo [1] · Extraer dígitos

1. Text Input code="MX-123". Formula: REGEX_Replace([code], "[^0-9]", "").
2. Ejecuta el flujo o la prueba indicada y revisa la salida o el estado correspondiente.

### Resultado

123 como texto.

## Para recordar

Una expresión regular describe un patrón, no texto literal necesariamente.
