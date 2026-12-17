---
titulo: Reportes reproducibles
orden: 10
busqueda:
  - Quarto
  - R Markdown
  - knitr
  - reporte
plantilla: curso
---

## Explicación

Quarto y R Markdown combinan texto, código y resultados en documentos que se pueden regenerar.

## Ejemplo [1] · Generar una tabla para un reporte

```r
knitr::kable(data.frame(pais = c("MX", "ES"), ventas = c(300, 100)))
```

kable prepara la tabla para el documento. Practica este ejemplo en una instalación de R con el entorno indicado en la ficha.

### Resultado

Tabla Markdown o del formato activo con dos filas y columnas pais y ventas.

## Para recordar

El documento debe declarar datos, dependencias y pasos.

## Nota

Requiere knitr.
