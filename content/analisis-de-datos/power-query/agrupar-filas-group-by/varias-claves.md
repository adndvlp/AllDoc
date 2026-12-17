---
titulo: Varias claves
orden: 30
busqueda:
  - agrupar por cliente y estado
  - granularidad
plantilla: curso
---

## Explicación

Agrupar por varias columnas crea un grupo por cada combinación, no por cada columna de manera independiente.

## Ejemplo [1] · Obtener importe por cliente y estado

```powerquery
Table.Group(Pedidos, {"cliente","estado"}, {{"total", each List.Sum([importe]), type number}})
```

Se incluyen cliente y estado en la clave.

### Resultado

(1,completado,600),(2,cancelado,80),(2,completado,150),(3,completado,150),(3,pendiente,50).

## Para recordar

Más claves pueden producir más filas.
