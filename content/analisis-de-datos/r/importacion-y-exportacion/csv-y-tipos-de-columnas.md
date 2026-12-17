---
titulo: CSV y tipos de columnas
orden: 20
busqueda:
  - read.csv
  - read_csv
  - tipos
  - separador
plantilla: curso
---

## Explicación

`read_csv()` admite `col_types`, `na` y `locale`; `read.csv()` es la alternativa base.

## Ejemplo [1] · Leer códigos de cliente

```r probar
readr::read_csv(I("codigo,monto\n001,100"),
  col_types = readr::cols(codigo = readr::col_character()))
```

La columna codigo no se convierte en número.

### Resultado

Fila codigo `"001"`, monto 100.

## Para recordar

Conserva los identificadores con ceros a la izquierda como texto.
