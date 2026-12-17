---
titulo: Errores
orden: 10
busqueda:
  - Error
  - DataFormat.Error
  - Expression.Error
plantilla: curso
---

## Explicación

Un error es un fallo al evaluar un valor o paso; no es lo mismo que null. Puede originarse en una conversión, un campo faltante o una conexión.

## Ejemplo [1] · Provocar una conversión inválida

```powerquery
Number.FromText("N/D", "es-ES")
```

El texto no representa un número.

### Resultado

Error de conversión, no null.

## Para recordar

Identifica la causa antes de eliminar o sustituir.
