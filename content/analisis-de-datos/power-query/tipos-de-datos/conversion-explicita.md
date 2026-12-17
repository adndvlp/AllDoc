---
titulo: Conversión explícita
orden: 50
busqueda:
  - cast
  - conversión
  - Number.From
  - Date.From
plantilla: curso
---

## Explicación

Las funciones `Number.From`, `Number.FromText`, `Text.From` y `Date.From` convierten valores individuales.

## Ejemplo [1] · Convertir un importe de texto

```powerquery
Number.FromText("150.50", "en-US")
```

La cultura especifica cómo interpretar los separadores.

### Resultado

150.5 como número.

## Para recordar

Convertir un texto inválido produce error si no lo controlas.
