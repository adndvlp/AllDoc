---
titulo: Control de versiones y pipelines
orden: 40
busqueda:
  - Git
  - targets
  - pipeline
  - tar_target
plantilla: curso
---

## Explicación

Git registra cambios de archivos; targets ejecuta etapas según dependencias y resultados previamente calculados.

## Ejemplo [1] · Definir una etapa de cálculo

```r
targets::tar_target(total, sum(c(100, 200)))
```

tar_target define la etapa; tar_make la ejecuta dentro de un pipeline. Practica este ejemplo en una instalación de R con el entorno indicado en la ficha.

### Resultado

Objeto de especificación de una etapa llamada total, que calcularía 300.

## Para recordar

Versiona código y configuración; excluye secretos y datos sensibles.

## Nota

Requiere targets y un archivo `_targets.R` para ejecutar el pipeline completo.
