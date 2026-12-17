---
titulo: Fechas y tiempos
orden: 10
busqueda:
  - fechas
  - calendario
  - duración
plantilla: curso
---

## Explicación

Las funciones `Date.*`, `Time.*`, `DateTime.*` y `Duration.*` extraen componentes y calculan periodos.

## Ejemplo [1] · Obtener el mes de un pedido

```powerquery
Date.Month(#date(2026,2,3))
```

Date.Month devuelve el número del mes.

### Resultado

2\.

## Para recordar

Convierte el texto en fecha antes de aplicar funciones temporales.
