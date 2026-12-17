---
titulo: rename y relocate
orden: 30
busqueda:
  - renombrar
  - mover columna
  - alias
plantilla: curso
---

## Explicación

`rename()` cambia nombres; `relocate()` mueve columnas.

## Ejemplo [1] · Renombrar el importe

```r probar
pedidos |> rename(importe = monto) |> names()
```

No cambia valores.

### Resultado

id, cliente_id, fecha, importe, estado, cupon.

## Para recordar

En rename usa `nuevo = anterior`.
