---
titulo: Reglas de calidad
orden: 50
busqueda:
  - validar PK
  - integridad
  - controles de calidad
plantilla: curso
---

## Explicación

Las reglas de calidad se pueden expresar como filtros, conteos o indicadores para comprobar claves, rangos y faltantes.

## Ejemplo [1] · Comprobar la clave de pedidos

```powerquery
[filas=Table.RowCount(Pedidos), claves=List.Count(List.Distinct(Pedidos[id])), sin_clave=Table.RowCount(Table.SelectRows(Pedidos,each [id] = null))]
```

Si filas y claves coinciden y no hay null, la clave es única y presente.

### Resultado

[filas=7, claves=7, sin_clave=0].

## Para recordar

El tipo de datos no garantiza unicidad ni validez de negocio.
