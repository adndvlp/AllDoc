---
titulo: Agregación por operación y reframe
orden: 50
busqueda:
  - .by
  - reframe
  - cuantiles por grupo
plantilla: curso
---

## Explicación

`.by` agrupa solo para una operación; `reframe()` permite devolver varias filas por grupo.

## Ejemplo [1] · Obtener mínimo y máximo en filas

```r probar
pedidos |> reframe(extremo = range(monto), .by = cliente_id)
```

range devuelve dos valores por grupo.

### Resultado

Dos filas por cliente: 1:100,200; 2:100,300; 3:50,150.

## Para recordar

reframe devuelve una tabla sin grupos.

## Nota

Requiere dplyr 1.1 o posterior.
