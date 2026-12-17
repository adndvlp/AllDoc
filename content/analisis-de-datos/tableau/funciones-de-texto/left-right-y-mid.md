---
titulo: LEFT, RIGHT y MID
orden: 30
busqueda:
  - subcadena
  - substring
  - prefijo
plantilla: curso
---

## Explicación

Extraen caracteres del inicio, final o una posición; MID comienza a contar en 1.

## Ejemplo [1] · Extraer número de pedido

Crea un campo calculado con esta expresión y muéstralo por `Linea`:

```text
RIGHT([Pedido],2)
```

### Resultado

Linea 1: 01.

## Para recordar

La longitud se mide en caracteres.
