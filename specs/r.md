> Las fichas se editan en [content/analisis-de-datos/r](../content/analisis-de-datos/r). Este archivo conserva los datos y las fuentes de la versión 1.

# R

**Clave** `r`

**Área** Análisis de datos · Lenguajes (ubicación propuesta)

**Resumen** Lenguaje para programar, transformar datos, realizar análisis estadísticos y comunicar resultados reproducibles.

**Alcance** Fundamentos de R, manipulación y limpieza con base R y tidyverse, estadística, visualización, consultas a bases de datos, métricas de negocio, automatización y extensiones de modelado, series temporales, ingeniería y análisis especializado. Los últimos grupos son de ampliación, no requisitos universales de entrevistas junior.

**Entorno** R 4.3 o posterior, RStudio opcional. Los ejemplos de tidyverse usan dplyr 1.1 o posterior, tidyr 1.3 o posterior y versiones compatibles de los demás paquetes. `paquete::función` indica qué biblioteca proporciona la función. Las dependencias adicionales se indican en cada ficha. No se presupone que AllDoc disponga de un ejecutor R ni de esos paquetes. Los resultados se etiquetan como esperados: no se ejecutaron en un intérprete R durante la preparación.

## Datos compartidos

Dataset ficticio de comercio. Ejecuta la preparación una vez por sesión; cada ejemplo es independiente y parte de estos objetos originales, salvo que se indiquen pasos en el propio ejemplo. Los importes están en una única moneda ficticia. `clientes$id` es único; `pedidos$cliente_id` referencia a clientes. Un pedido puede contener varias líneas de `detalle`. Los ejemplos que usan otros datos los crean localmente.

```r
# Instalar una vez si faltan los paquetes:
# install.packages(c("dplyr", "tidyr", "tibble", "readr", "stringr",
#                    "lubridate", "ggplot2", "purrr", "forcats"))

library(dplyr)
library(tidyr)

clientes <- tibble::tibble(
  id = 1:5,
  nombre = c("Ana", "Luis", "Marta", "Pedro", "Sofia"),
  pais = c("MX", "MX", "ES", NA_character_, "ES"),
  alta = as.Date(c("2026-01-01", "2026-01-10", "2026-02-01",
                  "2026-02-15", "2026-03-01"))
)
pedidos <- tibble::tibble(
  id = 101:106,
  cliente_id = c(1L, 1L, 2L, 3L, 3L, 2L),
  fecha = as.Date(c("2026-03-01", "2026-03-02", "2026-03-03",
                   "2026-04-01", "2026-04-02", "2026-04-03")),
  monto = c(100, 200, 300, 150, 50, 100),
  estado = c("completado", "completado", "completado", "cancelado",
             "completado", "completado"),
  cupon = c(NA_character_, "A10", NA_character_, NA_character_, "B5", "A10")
)
productos <- tibble::tibble(
  id = 1:3, producto = c("Mouse", "Teclado", "Monitor"),
  categoria = c("Accesorios", "Accesorios", "Pantallas"),
  precio = c(50, 100, 300)
)
detalle <- tibble::tibble(
  pedido_id = c(101L, 102L, 102L, 103L, 104L, 105L, 106L),
  producto_id = c(2L, 2L, 1L, 3L, 1L, 1L, 2L),
  cantidad = c(1, 1, 2, 1, 3, 1, 1),
  precio_unitario = c(100, 100, 50, 300, 50, 50, 100)
)
leads <- tibble::tibble(
  id = 1:5, email = c("ana@ejemplo.mx", "luis@ejemplo.mx",
    "ana@ejemplo.mx", NA_character_, "marta@ejemplo.mx"),
  canal = c("ads", "organico", "referido", "ads", "ads")
)
```

En los resultados, un vector se representa como `c(...)`; una tabla pequeña se describe por columnas y filas. Si no se especifica orden, no se promete uno. Los ejemplos que instalan paquetes, escriben archivos, generan gráficos o inician servicios necesitan los permisos correspondientes.

## Fuentes

Referencias oficiales y documentación de los proyectos para ampliar las reglas y comprobar variantes por versión. Los ejemplos y el dataset son originales y sus resultados son esperados, no registros de ejecución.

- [An Introduction to R (CRAN)](https://cran.r-project.org/doc/manuals/r-release/R-intro.html): tipos, vectores, matrices, factores, indexación, funciones, modelos y gráficos base.
- [R Language Definition (CRAN)](https://cran.r-project.org/doc/manuals/r-release/R-lang.html): evaluación, entornos, funciones, indexación, coerción y objetos.
- [R Data Import/Export (CRAN)](https://cran.r-project.org/doc/manuals/r-release/R-data.html): archivos, conexiones y formatos de intercambio.
- [R manuals](https://cran.r-project.org/manuals.html): manuales del lenguaje, administración y creación de paquetes.
- [RStudio IDE](https://docs.posit.co/ide/user/): consola, proyectos, editor y depuración.
- [tibble](https://tibble.tidyverse.org/reference/): creación, impresión y extracción de tablas.
- [dplyr](https://dplyr.tidyverse.org/reference/): selección, filtrado, mutate, summarise, group_by, distinct, joins, ranking y agregación condicional.
- [dplyr: mutating joins](https://dplyr.tidyverse.org/reference/mutate-joins.html): claves, tipos de join, relationship y na_matches.
- [dplyr: window functions](https://dplyr.tidyverse.org/articles/window-functions.html): rankings, offsets y acumulados.
- [dplyr: programming](https://dplyr.tidyverse.org/articles/programming.html): data masking, .data, .env y tidy evaluation.
- [tidyr](https://tidyr.tidyverse.org/reference/): pivots, separación, unnest, complete, fill y faltantes.
- [readr](https://readr.tidyverse.org/reference/): CSV, tipos de columnas y análisis de texto delimitado.
- [readxl](https://readxl.tidyverse.org/reference/) y [writexl](https://docs.ropensci.org/writexl/): lectura y escritura de Excel.
- [stringr](https://stringr.tidyverse.org/reference/): patrones, limpieza y transformación de cadenas.
- [lubridate](https://lubridate.tidyverse.org/reference/): parseo, periodos, intervalos y calendario.
- [forcats](https://forcats.tidyverse.org/reference/) y [purrr](https://purrr.tidyverse.org/reference/): factores e iteración.
- [slider](https://slider.r-lib.org/reference/): ventanas móviles.
- [stats de R](https://stat.ethz.ch/R-manual/R-devel/library/stats/html/00Index.html): estadística descriptiva e inferencial, pruebas, regresión, PCA, simulación y series temporales.
- [ggplot2](https://ggplot2.tidyverse.org/reference/): capas, geometrías, escalas, facetas y exportación.
- [broom](https://broom.tidymodels.org/reference/): tidy, glance y augment.
- [DBI](https://dbi.r-dbi.org/reference/), [RSQLite](https://rsqlite.r-dbi.org/) y [dbplyr](https://dbplyr.tidyverse.org/): conexiones, parámetros, transacciones y traducción a SQL.
- [httr2](https://httr2.r-lib.org/reference/) y [jsonlite (CRAN)](https://cran.r-project.org/package=jsonlite): HTTP, autenticación y JSON.
- [Quarto con R](https://quarto.org/docs/computations/r.html), [R Markdown](https://rmarkdown.rstudio.com/) y [knitr](https://yihui.org/knitr/): reportes reproducibles.
- [renv](https://rstudio.github.io/renv/), [targets](https://docs.ropensci.org/targets/) y [Git](https://git-scm.com/docs): dependencias, pipelines y control de versiones.
- [Shiny](https://shiny.posit.co/r/), [Quarto dashboards](https://quarto.org/docs/dashboards/) y [flexdashboard](https://pkgs.rstudio.com/flexdashboard/): aplicaciones reactivas y reportes en paneles.
- [zoo (CRAN)](https://cran.r-project.org/package=zoo), [xts](https://joshuaulrich.github.io/xts/) y [tsibble](https://tsibble.tidyverts.org/): datos indexados en el tiempo.
- [tidymodels: evaluación con remuestreo](https://www.tidymodels.org/start/resampling/), [recipes](https://recipes.tidymodels.org/), [parsnip](https://parsnip.tidymodels.org/), [workflows](https://workflows.tidymodels.org/) y [caret](https://topepo.github.io/caret/): entrenamiento, preprocesamiento, métricas y validación.
- [rpart (CRAN)](https://cran.r-project.org/package=rpart) y [ranger (CRAN)](https://cran.r-project.org/package=ranger): árboles y random forests.
- [R6](https://r6.r-lib.org/) y [methods de R](https://stat.ethz.ch/R-manual/R-devel/library/methods/html/00Index.html): clases y métodos.
- [data.table](https://rdatatable.gitlab.io/data.table/), [Arrow para R](https://arrow.apache.org/docs/r/) y [DuckDB para R](https://duckdb.org/docs/stable/clients/r): rendimiento, almacenamiento columnar y SQL analítico.
- [testthat](https://testthat.r-lib.org/), [devtools](https://devtools.r-lib.org/) y [usethis](https://usethis.r-lib.org/): pruebas y desarrollo de paquetes.
- [plotly para R](https://plotly.com/r/), [sf](https://r-spatial.github.io/sf/) y [gganimate](https://gganimate.com/): gráficos interactivos, geometrías y animación.
- [survival (CRAN)](https://cran.r-project.org/package=survival) y [tidytext](https://juliasilge.github.io/tidytext/): tiempo a evento y análisis de texto.
