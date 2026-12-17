---
titulo: INDEX y MATCH
orden: 70
busqueda:
  - INDICE COINCIDIR
  - buscar izquierda
plantilla: curso
---

## Explicación

Combina búsqueda de posición y extracción de valor, sin exigir que la columna de retorno esté a la derecha.

## Ejemplo [1] · Recuperar código a partir del nombre

```excel probar
=INDEX(Products!A2:A4,MATCH("Monitor",Products!B2:B4,0))
```

MATCH encuentra la posición; INDEX devuelve el valor.

### Resultado

P2.

## Para recordar

MATCH encuentra la posición; INDEX devuelve el valor.
