---
titulo: Guardar transformaciones
orden: 30
busqueda:
  - pipeline
  - asignar resultado
plantilla: curso
---

## Explicación

Los verbos de dplyr normalmente devuelven un nuevo objeto; para conservarlo se asigna a un nombre.

## Ejemplo [1] · Guardar pedidos completados

```r probar
validos <- pedidos |> filter(estado == "completado")
nrow(validos)
nrow(pedidos)
```

La tabla original conserva sus seis filas.

### Resultado

5 y 6.

## Para recordar

Sin `<-` no reemplazas la tabla original.
