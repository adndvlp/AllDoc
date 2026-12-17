---
titulo: REDUCE y SCAN
orden: 50
busqueda:
  - acumulador
  - reduce
  - scan
plantilla: curso
---

## Explicación

REDUCE acumula y devuelve el valor final; SCAN devuelve cada estado intermedio.

## Ejemplo [1] · Acumular importes

```excel probar
=SCAN(0,Sales!I2:I4,LAMBDA(acum,valor,acum+valor))
```

El valor inicial es el primer argumento.

### Resultado

200, 500, 1100.

## Para recordar

El valor inicial es el primer argumento.

## Nota

Microsoft 365 / Excel 2024; alternativa clásica: SUM con referencia inicial absoluta.
