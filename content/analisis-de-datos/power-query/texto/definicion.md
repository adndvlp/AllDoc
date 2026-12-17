---
titulo: Texto
orden: 10
busqueda:
  - funciones texto
  - normalizar cadenas
plantilla: curso
---

## Explicación

Las funciones `Text.*` limpian y transforman cadenas, especialmente claves y campos descriptivos.

## Ejemplo [1] · Limpiar mayúsculas y espacios de correos

```powerquery
Table.TransformColumns(Leads, {{"correo", each Text.Lower(Text.Trim(_)), type nullable text}})
```

La misma transformación se aplica a cada correo.

### Resultado

Ids 1 y 2 pasan a ana@ejemplo.com; null y vacío se conservan.

## Para recordar

Normaliza antes de comparar o combinar claves textuales.
