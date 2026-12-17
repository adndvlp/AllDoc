---
titulo: Trim y Clean
orden: 20
busqueda:
  - recortar
  - limpiar
  - espacios
  - saltos
plantilla: curso
---

## Explicación

`Text.Trim` quita caracteres de los extremos y `Text.Clean` elimina caracteres de control.

## Ejemplo [1] · Limpiar texto copiado

```powerquery
Text.Trim(Text.Clean("  Ana#(tab)  "))
```

Clean elimina la tabulación; Trim elimina los espacios de los extremos.

### Resultado

"Ana".

## Para recordar

Trim no elimina espacios internos.
