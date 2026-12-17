---
titulo: NPV e IRR
orden: 30
busqueda:
  - VNA
  - TIR
  - inversión
plantilla: curso
---

## Explicación

NPV descuenta flujos periódicos futuros; IRR encuentra la tasa que hace cero el valor presente neto.

## Ejemplo [1] · Evaluar inversión

```excel probar
=-100+NPV(10%,120)
=IRR({-100,120})
```

En NPV, el flujo inicial en t=0 se suma aparte.

### Resultado

9.0909 aproximadamente y 20%.

## Para recordar

En NPV, el flujo inicial en t=0 se suma aparte.
