---
titulo: Operador de coalescencia
orden: 40
busqueda:
  - coalesce
  - ??
  - valor por defecto
plantilla: curso
---

## Explicación

`??` devuelve el valor izquierdo si no es null; si es null, devuelve el derecho.

## Ejemplo [1] · Crear canal de reporte

```powerquery
Table.AddColumn(Pedidos, "canal_reporte", each [canal] ?? "Sin canal", type text)
```

La columna original se conserva.

### Resultado

id 105 tiene Sin canal; los otros seis conservan su canal.

## Para recordar

No reemplaza errores ni cadenas vacías.
