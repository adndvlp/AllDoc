---
titulo: Modificar el contexto de filtro
orden: 10
busqueda:
  - ALL
  - REMOVEFILTERS
  - ALLSELECTED
  - ALLEXCEPT
plantilla: curso
---

## Explicación

Las funciones de contexto permiten quitar o preservar filtros para obtener totales, porcentajes y comparaciones.

## Ejemplo [1] · Comparar con total de países

```dax
Ventas todos países = CALCULATE([Ventas], REMOVEFILTERS(Clientes[Pais]))
```

### Resultado

En tabla por país, Mexico muestra total de referencia 1100.

## Para recordar

Identifica qué filtro quieres retirar, no borres todo sin necesidad.
