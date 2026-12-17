---
titulo: Nulos y lógica
orden: 10
busqueda:
  - "null"
  - if
  - case
  - booleano
plantilla: curso
---

## Explicación

Las funciones lógicas permiten clasificar registros, tratar faltantes y crear indicadores.

## Ejemplo [1] · Identificar canal faltante

Crea un campo calculado con esta expresión y muéstralo por `Linea`:

```text
ISNULL([Canal])
```

### Resultado

Linea 5: True.

## Para recordar

Un valor ausente no equivale a cero.
