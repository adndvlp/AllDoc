---
titulo: ISNUMBER, ISTEXT e ISLOGICAL
orden: 30
busqueda:
  - ESNUMERO
  - ESTEXTO
  - ESLOGICO
plantilla: curso
---

## Explicación

Identifican números, texto y valores lógicos.

## Ejemplo [1] · Validar tipos

```excel probar
=ISNUMBER(Sales!I2)
=ISTEXT(Sales!C2)
=ISLOGICAL(2>1)
```

Un número guardado como texto no es numérico.

### Resultado

TRUE, TRUE, TRUE.

## Para recordar

Un número guardado como texto no es numérico.
