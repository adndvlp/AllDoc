---
titulo: Filtros de texto
orden: 50
busqueda:
  - contains
  - empieza con
  - termina con
  - LIKE
plantilla: curso
---

## Explicación

`Text.Contains`, `Text.StartsWith` y `Text.EndsWith` buscan patrones sin comodines SQL.

## Ejemplo [1] · Buscar nombres con la letra a

```powerquery
Table.SelectRows(Clientes, each Text.Contains([nombre], "a", Comparer.OrdinalIgnoreCase))
```

El comparador ignora diferencias de caso.

### Resultado

Ana y Marta (clientes 1 y 3).

## Para recordar

Especifica comparador si quieres ignorar mayúsculas y controla null.
