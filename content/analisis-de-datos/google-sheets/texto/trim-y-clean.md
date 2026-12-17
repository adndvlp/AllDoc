---
titulo: TRIM y CLEAN
orden: 40
busqueda:
  - TRIM y CLEAN
  - quitar espacios y saltos de línea
plantilla: curso
---

## Explicación

TRIM ajusta espacios normales; CLEAN elimina caracteres de control ASCII no imprimibles.

## Ejemplo [1] · Quitar espacios y saltos de línea

```excel probar
=TRIM(CLEAN("  Ana"&CHAR(10)&"  "))
```

### Resultado

Ana.

## Para recordar

No limpian todos los espacios Unicode.
