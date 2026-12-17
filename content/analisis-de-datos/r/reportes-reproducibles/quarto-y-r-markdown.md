---
titulo: Quarto y R Markdown
orden: 20
busqueda:
  - qmd
  - Rmd
  - render
  - chunk
plantilla: curso
---

## Explicación

Un archivo `.qmd` o `.Rmd` contiene bloques de código R; el motor ejecuta esos bloques durante el renderizado.

## Ejemplo [1] · Preparar y renderizar un reporte mínimo

````r
ruta <- tempfile(fileext = ".qmd")
writeLines(c("---", "title: Ventas", "format: html", "---", "", "```{r}", "sum(c(100, 200))", "```"), ruta)
# quarto::quarto_render(ruta)
````

La llamada de renderizado queda comentada para no exigir la instalación de Quarto. Practica este ejemplo en una instalación de R con el entorno indicado en la ficha.

### Resultado

Archivo QMD que, al renderizarse, muestra el resultado 300 en HTML.

## Para recordar

Un documento reproducible no debe depender de objetos creados manualmente en la consola.

## Nota

Para renderizar se necesita Quarto CLI, paquete quarto y un motor R/knitr disponible; R Markdown usa rmarkdown::render().
