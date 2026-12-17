---
titulo: Conversión y coerción
orden: 40
busqueda:
  - cast
  - convertir
  - coerción
plantilla: curso
---

## Explicación

`as.numeric()`, `as.integer()`, `as.character()` y `as.logical()` convierten tipos; R también puede convertirlos automáticamente.

## Ejemplo [1] · Convertir importes de texto

```r probar
as.numeric(c("10", "20.5"))
```

El texto debe representar números válidos.

### Resultado

`c(10, 20.5)`.

## Para recordar

Comprueba conversiones inválidas y pérdida de precisión.

## Nota

Un texto no numérico produce NA y advertencia. Un factor requiere convertir sus etiquetas, no sus códigos.
