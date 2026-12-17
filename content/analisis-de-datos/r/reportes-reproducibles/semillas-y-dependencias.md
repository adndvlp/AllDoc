---
titulo: Semillas y dependencias
orden: 30
busqueda:
  - renv
  - lockfile
  - reproducibilidad
plantilla: curso
---

## Explicación

`renv` registra versiones de dependencias en un archivo de bloqueo, permitiendo restaurarlas posteriormente.

## Ejemplo [1] · Consultar instrucciones de restauración

```r
help("restore", package = "renv")
```

La consulta no instala ni cambia paquetes. Practica este ejemplo en una instalación de R con el entorno indicado en la ficha.

### Resultado

Documentación de la restauración de dependencias.

## Para recordar

`renv::snapshot()` registra; `renv::restore()` restaura.

## Nota

Requiere renv; init, snapshot y restore deben ejecutarse conscientemente en el proyecto correspondiente.
