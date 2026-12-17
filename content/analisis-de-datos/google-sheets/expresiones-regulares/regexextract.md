---
titulo: REGEXEXTRACT
orden: 30
busqueda:
  - REGEXEXTRACT
  - extraer dígitos del código
plantilla: curso
---

## Explicación

Extrae la primera coincidencia o los grupos de captura.

## Ejemplo [1] · Extraer dígitos del código

```excel probar
=REGEXEXTRACT("MX-123","[0-9]+")
```

### Resultado

123 como texto.

## Para recordar

Usa IFNA si el patrón puede faltar.
