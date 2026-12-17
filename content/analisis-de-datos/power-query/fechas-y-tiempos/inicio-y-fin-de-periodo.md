---
titulo: Inicio y fin de periodo
orden: 30
busqueda:
  - inicio de mes
  - fin de mes
  - agrupar mensual
plantilla: curso
---

## Explicación

`Date.StartOfMonth` y `Date.EndOfMonth` devuelven los límites del mes; existen equivalentes para otras unidades.

## Ejemplo [1] · Crear periodo mensual

```powerquery
Table.AddColumn(Pedidos, "mes", each Date.StartOfMonth([fecha]), type date)
```

Cada fecha se convierte en el primer día de su mes.

### Resultado

Ids 101–103: 2026-01-01; 104–107: 2026-02-01.

## Para recordar

Usar el inicio del mes como clave conserva año y mes juntos.
