---
titulo: Reordenar y dependencia
orden: 30
busqueda:
  - orden de pasos
  - referencias
  - dependencias
plantilla: curso
---

## Explicación

Mover transformaciones altera los datos disponibles y puede cambiar resultados o producir errores.

## Ejemplo [1] · Detectar un orden inválido

```powerquery
let T = Table.RemoveColumns(Pedidos,{"estado"}) in Table.SelectRows(T,each [estado] = "completado")
```

El filtro intenta usar un campo que ya no existe.

### Resultado

Error por el campo estado ausente.

## Para recordar

No elimines una columna antes de un paso que la necesita.
