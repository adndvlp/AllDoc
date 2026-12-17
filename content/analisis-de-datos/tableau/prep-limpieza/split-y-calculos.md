---
titulo: Split y cálculos
orden: 60
busqueda:
  - split
  - calculated field
  - dominio
plantilla: curso
---

## Explicación

Divide texto en columnas o crea campos derivados en Clean Step.

## Ejemplo [1] · Extraer dominio de email

En Clean Step de leads crea SPLIT([Email],'@',2).

### Resultado

L01: example.com; L04: NULL si Email se importó nulo.

## Para recordar

Revisa nulos y delimitadores ausentes.
