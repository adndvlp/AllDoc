---
titulo: Texto y NLP
orden: 50
busqueda:
  - tidytext
  - tokens
  - NLP
  - TF-IDF
plantilla: curso
---

## Explicación

El procesamiento de lenguaje natural transforma texto en representaciones útiles para analizar contenido.

## Ejemplo [1] · Separar reseñas en palabras

```r
x <- tibble::tibble(id = 1:2, reseña = c("muy bueno", "buen precio"))
tidytext::unnest_tokens(x, palabra, reseña) |> count(palabra)
```

Cada palabra pasa a una fila. Practica este ejemplo en una instalación de R con el entorno indicado en la ficha.

### Resultado

Cuatro términos con frecuencia 1: buen, bueno, muy, precio.

## Para recordar

La tokenización depende de idioma y objetivo; cuenta términos sin perder contexto de interpretación.

## Nota

Requiere tidytext.
