---
titulo: Texto y números
orden: 20
busqueda:
  - texto
  - decimal
  - entero
  - moneda
plantilla: curso
---

## Explicación

`text`, `number`, `Int64.Type` y `Currency.Type` representan texto y distintos formatos numéricos.

## Ejemplo [1] · Conservar un código con ceros

```powerquery
Text.From("0012")
```

No se convierte a entero.

### Resultado

"0012".

## Para recordar

Los códigos con ceros a la izquierda suelen ser texto; moneda fija evita ciertos problemas de precisión.
