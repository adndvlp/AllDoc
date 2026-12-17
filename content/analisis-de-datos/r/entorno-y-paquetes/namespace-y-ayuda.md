---
titulo: Namespace y ayuda
orden: 40
busqueda:
  - ayuda
  - namespace
  - conflictos
  - documentación
plantilla: curso
---

## Explicación

`::` accede a una función exportada de un paquete sin adjuntarlo; `?` abre su ayuda.

## Ejemplo [1] · Consultar ayuda de una función

```r
?dplyr::filter
```

El prefijo identifica la biblioteca. Practica este ejemplo en una instalación de R con el entorno indicado en la ficha.

### Resultado

Página de ayuda de `filter()` en la interfaz disponible.

## Para recordar

Usa `paquete::función` cuando haya nombres iguales.
