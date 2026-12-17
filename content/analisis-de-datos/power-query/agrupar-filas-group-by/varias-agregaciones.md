---
titulo: Varias agregaciones
orden: 20
busqueda:
  - Group By Advanced
  - conteo y suma
  - varias métricas
plantilla: curso
---

## Explicación

Un grupo puede devolver varias métricas mediante una lista de definiciones.

## Ejemplo [1] · Calcular ventas y pedidos por cliente

```powerquery
Table.Group(Pedidos, {"cliente"}, {{"total", each List.Sum([importe]), type number}, {"pedidos", each Table.RowCount(_), Int64.Type}})
```

En Agrupar por, modo Avanzado, añade ambas agregaciones.

### Resultado

(1,600,3),(2,230,2),(3,200,2).

## Para recordar

Cada función recibe las filas del grupo.
