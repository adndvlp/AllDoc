---
titulo: Concatenación y separación
orden: 40
busqueda:
  - CONCAT
  - paste0
  - split
plantilla: curso
---

## Explicación

`paste()` y `str_c()` unen cadenas; `str_split()` devuelve una lista de fragmentos.

## Ejemplo [1] · Crear códigos

```r probar
paste(c("MX", "ES"), c("001", "002"), sep = "-")
```

Se combinan por posición.

### Resultado

`c("MX-001", "ES-002")`.

## Para recordar

`sep` separa componentes; `collapse` junta elementos del vector.
