---
titulo: Pipe base y magrittr
orden: 20
busqueda:
  - "%>%"
  - pipe nativo
  - placeholder
plantilla: curso
---

## Explicación

`|>` pertenece a R base; `%>%` es de magrittr y permite usar el marcador `.`.

## Ejemplo [1] · Encadenar dos operaciones

```r probar
c(10, 20) |> mean() |> round(1)
```

La salida de mean entra en round.

### Resultado

`15`.

## Para recordar

No todos los usos de `.` se traducen directamente a `|>`.

## Nota

Pipe base desde R 4.1.
