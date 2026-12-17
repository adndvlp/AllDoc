---
titulo: MAKEARRAY
orden: 80
busqueda:
  - MAKEARRAY
  - crear tabla de multiplicación
plantilla: curso
---

## Explicación

Crea una matriz calculando cada posición con una LAMBDA de fila y columna.

## Ejemplo [1] · Crear tabla de multiplicación

```excel probar
=MAKEARRAY(2,3,LAMBDA(f,c,f*c))
```

### Resultado

1,2,3; 2,4,6.

## Para recordar

Los índices empiezan en 1.
