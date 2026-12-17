---
titulo: merge y cross_join
orden: 60
busqueda:
  - merge
  - CROSS JOIN
  - self join
plantilla: curso
---

## Explicación

`merge()` es la unión de base R; `cross_join()` genera todas las combinaciones de filas. Un self join une una tabla consigo misma.

## Ejemplo [1] · Combinar países y canales

```r probar
cross_join(tibble::tibble(pais = c("MX", "ES")), tibble::tibble(canal = c("ads", "web")))
```

No se requiere clave.

### Resultado

4 filas: MX/ads, MX/web, ES/ads, ES/web.

## Para recordar

El producto cartesiano de n y m filas tiene n × m filas.
