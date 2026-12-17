---
titulo: PIVOT y UNPIVOT
orden: 60
busqueda:
  - pivot
  - unpivot
  - wide
  - long
plantilla: curso
---

## Explicación

PIVOT transforma valores de una dimensión en columnas con una agregación. UNPIVOT convierte columnas seleccionadas en filas.

## Ejemplo [1] · Obtener columnas por estado

```sql
SELECT * FROM (SELECT status,amount FROM orders)
PIVOT (SUM(amount) FOR status IN ('completed' AS completados,'cancelled' AS cancelados));
```

PIVOT convierte cada estado especificado en una columna de suma.

### Resultado

Una fila completados=950.00 y cancelados=220.00.

## Para recordar

PIVOT cambia el grano y puede producir columnas NULL.
