---
titulo: REGEXMATCH
orden: 20
busqueda:
  - REGEXMATCH
  - identificar dominio de correo
plantilla: curso
---

## Explicación

Devuelve si un texto cumple un patrón.

## Ejemplo [1] · Identificar dominio de correo

```excel
=REGEXMATCH(Clientes!E2,"@example\.com$")
```

Practica este ejemplo en Google Sheets con el entorno indicado en la ficha.

### Resultado

TRUE.

## Para recordar

^ y $ anclan inicio y fin.
