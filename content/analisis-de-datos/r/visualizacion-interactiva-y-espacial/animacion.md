---
titulo: Animación
orden: 40
busqueda:
  - gganimate
  - transition_states
  - animation
plantilla: curso
---

## Explicación

gganimate crea secuencias de estados a partir de gráficos ggplot2.

## Ejemplo [1] · Definir una animación de ventas

```r
x <- data.frame(mes = c("marzo", "abril"), ventas = c(600, 150))
g <- ggplot2::ggplot(x, ggplot2::aes(x = "Total", y = ventas)) + ggplot2::geom_col() + gganimate::transition_states(mes)
# gganimate::animate(g)
```

transition_states define estados sucesivos. Practica este ejemplo en una instalación de R con el entorno indicado en la ficha.

### Resultado

Objeto animable; al renderizar muestra una barra que cambia de 600 a 150.

## Para recordar

Cada estado debe conservar una identificación coherente de marcas.

## Nota

Requiere gganimate y un renderizador compatible para producir la animación.
