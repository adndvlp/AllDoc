---
titulo: CONTAINS, STARTSWITH y ENDSWITH
orden: 40
busqueda:
  - buscar texto
  - contains
plantilla: curso
---

## Explicación

Comprueban si un texto contiene, empieza o termina con un patrón.

## Ejemplo [1] · Detectar producto

Crea un campo calculado con esta expresión y muéstralo por `Linea`:

```text
CONTAINS(LOWER([Producto]),'tec')
```

### Resultado

Linea 2: True; linea 1: False.

## Para recordar

Devuelven booleanos; normaliza el caso si importa.
