---
titulo: try otherwise
orden: 40
busqueda:
  - try otherwise
  - capturar error
plantilla: curso
---

## Explicación

`try ... otherwise` usa un valor alternativo cuando falla una expresión.

## Ejemplo [1] · Convertir un número de forma segura

```powerquery
try Number.FromText("N/D", "es-ES") otherwise null
```

Se captura la conversión inválida.

### Resultado

null.

## Para recordar

Coloca try cerca de la operación que puede fallar.
