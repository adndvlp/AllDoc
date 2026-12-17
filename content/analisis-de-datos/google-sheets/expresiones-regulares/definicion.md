---
titulo: Expresiones regulares
orden: 10
busqueda:
  - Expresiones regulares
  - detectar código válido
plantilla: curso
---

## Explicación

Las expresiones regulares describen patrones de texto; Sheets usa RE2.

## Ejemplo [1] · Detectar código válido

```excel
=REGEXMATCH("MX-123","^[A-Z]{2}-[0-9]{3}$")
```

Practica este ejemplo en Google Sheets con el entorno indicado en la ficha.

### Resultado

TRUE.

## Para recordar

Los patrones se escriben como cadenas.
