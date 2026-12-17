---
titulo: Desarrollo de paquetes
orden: 50
busqueda:
  - devtools
  - usethis
  - roxygen2
  - R CMD check
plantilla: curso
---

## Explicación

Un paquete organiza código en R/, metadatos en DESCRIPTION, exportaciones en NAMESPACE y pruebas en tests/.

## Ejemplo [1] · Consultar metadatos de un paquete instalado

```r probar
packageDescription("dplyr", fields = c("Package", "Version"))
```

DESCRIPTION declara metadatos.

### Resultado

Nombre dplyr y versión instalada.

## Para recordar

Documenta funciones y declara dependencias; no dependas de paquetes adjuntados por casualidad.

## Nota

Para crear y comprobar paquetes se usan usethis::create_package(), devtools::document() y devtools::check().
