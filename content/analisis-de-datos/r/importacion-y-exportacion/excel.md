---
titulo: Excel
orden: 30
busqueda:
  - xlsx
  - sheet
  - range
  - Excel
plantilla: curso
---

## Explicación

`readxl::read_excel()` lee hojas y rangos de un libro; writexl permite crearlos.

## Ejemplo [1] · Crear y leer una hoja de prueba

```r
ruta <- tempfile(fileext = ".xlsx")
writexl::write_xlsx(list(Ventas = data.frame(monto = c(10, 20))), ruta)
readxl::read_excel(ruta, sheet = "Ventas")
```

Se usa un archivo temporal. Practica este ejemplo en una instalación de R con el entorno indicado en la ficha.

### Resultado

Tabla con monto 10 y 20.

## Para recordar

Selecciona la hoja y revisa los tipos inferidos.

## Nota

Requiere readxl y writexl.
