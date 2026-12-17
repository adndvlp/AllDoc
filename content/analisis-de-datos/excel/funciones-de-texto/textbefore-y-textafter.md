---
titulo: TEXTBEFORE y TEXTAFTER
orden: 100
busqueda:
  - TEXTOANTES
  - TEXTODESPUES
  - separar correo
plantilla: curso
---

## Explicación

Extraen lo anterior o posterior a un delimitador.

## Ejemplo [1] · Separar correo

```excel probar
=TEXTBEFORE(Leads!B2,"@")
=TEXTAFTER(Leads!B2,"@")
```

Sirven cuando la posición del delimitador varía.

### Resultado

ana; example.com.

## Para recordar

Sirven cuando la posición del delimitador varía.

## Nota

Microsoft 365 / Excel 2024; alternativa antigua: LEFT y FIND, o MID y LEN.
