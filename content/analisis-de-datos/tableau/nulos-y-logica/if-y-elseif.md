---
titulo: IF y ELSEIF
orden: 20
busqueda:
  - if then else
  - segmentos
plantilla: curso
---

## Explicación

Evalúan condiciones en orden; ELSE define la alternativa cuando ninguna se cumple.

## Ejemplo [1] · Clasificar importes

Crea un campo calculado con esta expresión y muéstralo por `Linea`:

```text
IF [Ventas]>=300 THEN 'Alto' ELSEIF [Ventas]>=100 THEN 'Medio' ELSE 'Bajo' END
```

### Resultado

Linea 6 Alto; linea 1 Medio; linea 5 Bajo.

## Para recordar

La primera condición verdadera determina la salida.
