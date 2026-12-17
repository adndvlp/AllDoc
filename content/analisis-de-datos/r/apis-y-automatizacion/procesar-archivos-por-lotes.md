---
titulo: Procesar archivos por lotes
orden: 40
busqueda:
  - automatizar CSV
  - batch
  - list.files
plantilla: curso
---

## Explicación

`list.files()` localiza archivos y funciones de iteración procesan cada uno.

## Ejemplo [1] · Leer dos archivos de prueba

```r probar
dir <- tempfile(); dir.create(dir)
write.csv(data.frame(monto = 10), file.path(dir, "a.csv"), row.names = FALSE)
write.csv(data.frame(monto = 20), file.path(dir, "b.csv"), row.names = FALSE)
archivos <- list.files(dir, pattern = "[.]csv$", full.names = TRUE)
bind_rows(lapply(archivos, read.csv))
```

Se trabaja únicamente en un directorio temporal.

### Resultado

Dos filas con monto 10 y 20.

## Para recordar

Valida esquemas antes de concatenar.
