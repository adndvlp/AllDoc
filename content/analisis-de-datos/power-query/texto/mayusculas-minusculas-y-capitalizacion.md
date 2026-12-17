---
titulo: Mayúsculas, minúsculas y capitalización
orden: 30
busqueda:
  - upper lower proper
  - capitalizar
plantilla: curso
---

## Explicación

`Text.Upper`, `Text.Lower` y `Text.Proper` cambian la capitalización.

## Ejemplo [1] · Normalizar un país

```powerquery
Text.Upper("México", "es-MX")
```

Se indica la cultura para el cambio de caso.

### Resultado

"MÉXICO".

## Para recordar

Normaliza identificadores de texto de manera coherente.
