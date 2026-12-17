---
titulo: forcats
orden: 30
busqueda:
  - fct_relevel
  - fct_reorder
  - fct_lump
plantilla: curso
---

## Explicación

`forcats` permite reordenar, renombrar y agrupar niveles.

## Ejemplo [1] · Colocar una categoría primero

```r probar
forcats::fct_relevel(factor(c("MX", "ES")), "MX") |> levels()
```

`fct_relevel()` modifica el orden de niveles.

### Resultado

`c("MX", "ES")`.

## Para recordar

Cambia niveles sin modificar el resto de los datos.

## Nota

Requiere forcats.
