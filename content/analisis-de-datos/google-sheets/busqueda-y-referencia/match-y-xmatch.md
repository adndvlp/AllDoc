---
titulo: MATCH y XMATCH
orden: 60
busqueda:
  - MATCH y XMATCH
  - encontrar la posición de p3
plantilla: curso
---

## Explicación

Devuelven la posición de una coincidencia; XMATCH usa exacta por defecto.

## Ejemplo [1] · Encontrar la posición de P3

```excel probar
={MATCH("P3",Productos!A2:A5,0),XMATCH("P3",Productos!A2:A5)}
```

### Resultado

3, 3.

## Para recordar

MATCH con 0 exige coincidencia exacta.
