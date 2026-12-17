---
titulo: LEN y concatenación
orden: 60
busqueda:
  - longitud
  - concatenar
  - etiqueta
plantilla: curso
---

## Explicación

LEN cuenta caracteres; + concatena cadenas en Tableau.

## Ejemplo [1] · Crear etiqueta

Crea un campo calculado con esta expresión y muéstralo por `Linea`:

```text
[Pedido]+'-'+STR([Linea])
```

### Resultado

Linea 1: P01-1.

## Para recordar

Convierte números a texto con STR antes de concatenar.
