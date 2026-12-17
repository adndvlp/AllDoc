---
titulo: REMOVEFILTERS y ALL
orden: 20
busqueda:
  - removefilters
  - all
  - total general
plantilla: curso
---

## Explicación

REMOVEFILTERS quita filtros; ALL también puede devolver una tabla de valores o filas para otras funciones.

## Ejemplo [1] · Porcentaje del total por categoría

```dax
% categoría = DIVIDE([Ventas], CALCULATE([Ventas], REMOVEFILTERS(Productos[Categoria])))
```

### Resultado

Tecnologia 59.09%; Muebles 40.91%.

## Para recordar

REMOVEFILTERS expresa mejor la intención si solo quieres eliminar filtros.

## Nota

Formatea como porcentaje.
