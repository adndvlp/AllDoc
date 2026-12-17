---
titulo: SCAN
orden: 60
busqueda:
  - SCAN
  - acumular tres ingresos
plantilla: curso
---

## Explicación

Devuelve cada resultado intermedio del acumulador.

## Ejemplo [1] · Acumular tres ingresos

```excel probar
=SCAN(0,{10;20;30},LAMBDA(acc,x,acc+x))
```

### Resultado

10,30,60.

## Para recordar

Útil para acumulados como SUM OVER en SQL.
