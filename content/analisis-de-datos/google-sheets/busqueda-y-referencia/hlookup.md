---
titulo: HLOOKUP
orden: 30
busqueda:
  - HLOOKUP
  - recuperar objetivo de febrero
plantilla: curso
---

## Explicación

Busca horizontalmente en la primera fila y devuelve otra fila.

## Ejemplo [1] · Recuperar objetivo de febrero

```excel probar
=HLOOKUP("Feb",{"Ene","Feb";100,120},2,FALSE)
```

### Resultado

120\.

## Para recordar

El índice de fila empieza en 1 dentro del rango.
