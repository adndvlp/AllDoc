---
titulo: Conversión de tipos
orden: 50
busqueda:
  - cast
  - string
  - int
  - float
  - date
plantilla: curso
---

## Explicación

STR, INT, FLOAT, DATE y DATETIME convierten valores entre tipos compatibles.

## Ejemplo [1] · Convertir identificador en texto

Crea un campo calculado con esta expresión y muéstralo por `Linea`:

```text
'L-'+STR([Linea])
```

### Resultado

Linea 1: L-1.

## Para recordar

Formatear no es convertir.
