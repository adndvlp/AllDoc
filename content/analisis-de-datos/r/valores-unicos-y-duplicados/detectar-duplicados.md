---
titulo: Detectar duplicados
orden: 20
busqueda:
  - duplicados
  - count
  - HAVING
plantilla: curso
---

## Explicación

Un conteo por clave seguido de un filtro identifica claves repetidas.

## Ejemplo [1] · Detectar correos repetidos

```r probar
leads |> filter(!is.na(email)) |> count(email) |> filter(n > 1)
```

No se eliminan registros aún.

### Resultado

Fila `ana@ejemplo.mx`, n=2.

## Para recordar

Excluye NA si no representa una clave real.
