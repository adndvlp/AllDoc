---
titulo: UNION, INTERSECT y EXCEPT
orden: 70
busqueda:
  - union
  - intersect
  - except
  - conjuntos DAX
plantilla: curso
---

## Explicación

Combinan tablas, obtienen coincidencias o restan filas entre tablas con columnas compatibles. UNION conserva duplicados.

## Ejemplo [1] · Comparar compradores de dos años

```dax
EVALUATE
EXCEPT(
    CALCULATETABLE(VALUES(Pedidos[ClienteID]), Calendario[Año]=2026, Pedidos[Estado]="completed"),
    CALCULATETABLE(VALUES(Pedidos[ClienteID]), Calendario[Año]=2025, Pedidos[Estado]="completed")
)
```

### Resultado

Una fila, ClienteID 3, que compró en 2026 pero no en 2025.

## Para recordar

El orden de columnas debe corresponder y los duplicados importan.

## Nota

Ejecuta en vista Consulta DAX. Requiere columna Año de Calendario.
