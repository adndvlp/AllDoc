---
titulo: VLOOKUP
orden: 20
busqueda:
  - VLOOKUP
  - buscar precio por producto
plantilla: curso
---

## Explicación

Busca en la primera columna del rango y devuelve una columna a la derecha.

## Ejemplo [1] · Buscar precio por producto

```excel probar
=VLOOKUP("P2",Productos!A2:D5,4,FALSE)
```

### Resultado

300\.

## Para recordar

FALSE exige coincidencia exacta; no omitas este argumento para IDs.
