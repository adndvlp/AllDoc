---
titulo: Sintaxis y variables VAR / RETURN
orden: 60
busqueda:
  - VAR
  - RETURN
  - sintaxis
  - referencias
plantilla: curso
---

## Explicación

Una variable guarda un resultado dentro de una expresión y RETURN indica el valor final.

## Ejemplo [1] · Calcular ticket con variables

```dax
Ticket variable =
VAR Total = [Ventas]
VAR N = [Pedidos completados]
RETURN DIVIDE(Total, N)
```

### Resultado

157.14 con formato de dos decimales.

## Para recordar

Una variable se evalúa en su contexto de definición.
