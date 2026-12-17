---
titulo: IIF
orden: 50
busqueda:
  - iif
  - ternario
plantilla: curso
---

## Explicación

IIF elige una expresión para verdadero, falso y opcionalmente desconocido.

## Ejemplo [1] · Crear indicador

Crea un campo calculado con esta expresión y muéstralo por `Linea`:

```text
IIF([Estado]='Completado',1,0)
```

### Resultado

Linea 1: 1; linea 5: 0.

## Para recordar

La condición nula no es necesariamente falsa.
