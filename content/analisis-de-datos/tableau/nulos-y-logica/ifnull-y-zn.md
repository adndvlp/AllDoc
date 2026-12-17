---
titulo: IFNULL y ZN
orden: 40
busqueda:
  - ifnull
  - zn
  - reemplazar null
plantilla: curso
---

## Explicación

IFNULL sustituye un nulo por un valor compatible; ZN devuelve cero si un número es nulo.

## Ejemplo [1] · Rellenar canal

Crea un campo calculado con esta expresión y muéstralo por `Linea`:

```text
IFNULL([Canal],'Sin canal')
```

### Resultado

Linea 5: Sin canal.

## Para recordar

ZN no genera filas inexistentes.
