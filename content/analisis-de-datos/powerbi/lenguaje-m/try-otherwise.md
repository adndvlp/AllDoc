---
titulo: try otherwise
orden: 50
busqueda:
  - try otherwise
  - error handling
plantilla: curso
---

## Explicación

Captura un error de evaluación y devuelve una alternativa definida.

## Ejemplo [1] · Convertir texto inválido

```powerquery
Table.AddColumn(Sucios, "ImporteValido", each try Number.FromText([Importe], "en-US") otherwise null, type nullable number)
```

### Resultado

Id 3: null; Id 1: 100.

## Para recordar

No ocultes errores sin registrar su causa.
