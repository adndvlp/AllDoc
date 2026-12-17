---
titulo: ARRAYFORMULA
orden: 30
busqueda:
  - ARRAYFORMULA
  - calcular importes en bloque
plantilla: curso
---

## Explicación

Permite aplicar ciertas expresiones a rangos y expandir resultados.

## Ejemplo [1] · Calcular importes en bloque

```excel probar
=ARRAYFORMULA(Ventas!E2:E9*Ventas!F2:F9)
```

### Resultado

Columna: 200,300,600,100,300,400,200,300.

## Para recordar

Muchas funciones de arrays ya se expanden sin ARRAYFORMULA.
