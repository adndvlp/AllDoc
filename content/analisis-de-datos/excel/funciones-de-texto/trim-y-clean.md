---
titulo: TRIM y CLEAN
orden: 50
busqueda:
  - ESPACIOS
  - LIMPIAR
plantilla: curso
---

## Explicación

TRIM elimina espacios ASCII sobrantes; CLEAN elimina ciertos caracteres de control.

## Ejemplo [1] · Limpiar nombre

```excel probar
=TRIM("  Ana   Ruiz  ")
```

No eliminan todos los caracteres invisibles Unicode.

### Resultado

Ana Ruiz.

## Ejemplo [2] · Eliminar tabulador

```excel probar
=CLEAN("Ana"&CHAR(9)&"Ruiz")
```

No eliminan todos los caracteres invisibles Unicode.

### Resultado

AnaRuiz.

## Para recordar

No eliminan todos los caracteres invisibles Unicode.
