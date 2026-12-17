---
titulo: Agregaciones con condiciones
orden: 10
busqueda:
  - Agregaciones con condiciones
  - sumar pedidos completados
plantilla: curso
---

## Explicación

Calculan un resumen solo de filas que cumplen criterios.

## Ejemplo [1] · Sumar pedidos completados

```excel probar
=SUMIF(Ventas!H2:H9,"completed",Ventas!J2:J9)
```

### Resultado

2000\.

## Para recordar

Los rangos deben estar alineados por fila.
