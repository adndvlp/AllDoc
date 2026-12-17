---
titulo: Rangos acotados y funciones volátiles
orden: 60
busqueda:
  - volatile functions
  - full column
  - LET
plantilla: curso
---

## Explicación

Limitar rangos y evitar cálculos repetidos reduce costo en libros grandes.

## Ejemplo [1] · Evitar cálculo repetido

```excel probar
=LET(total,SUM(tSales[amount]),total+total*10%)
```

Prefiere referencias a tablas, reutilización y medición real.

### Resultado

2310; el total se define una vez.

## Para recordar

Prefiere referencias a tablas, reutilización y medición real.
