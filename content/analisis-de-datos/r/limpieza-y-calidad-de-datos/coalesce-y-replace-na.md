---
titulo: coalesce y replace_na
orden: 20
busqueda:
  - COALESCE
  - imputar
  - reemplazar NA
plantilla: curso
---

## Explicación

`coalesce()` toma el primer valor no faltante por posición; `replace_na()` sustituye faltantes con valores elegidos.

## Ejemplo [1] · Mostrar país desconocido

```r probar
clientes |> mutate(pais = coalesce(pais, "Desconocido")) |> pull(pais)
```

Solo cambia el NA.

### Resultado

`c("MX", "MX", "ES", "Desconocido", "ES")`.

## Para recordar

El sustituto debe tener un tipo compatible.
