---
titulo: else if y switch
orden: 20
busqueda:
  - else if
  - switch
  - ramas
plantilla: curso
---

## Explicación

`else if` prueba condiciones sucesivas; `switch()` selecciona alternativas por nombre o posición.

## Ejemplo [1] · Elegir una tasa por país

```r probar
pais <- "MX"
switch(pais, MX = 0.16, ES = 0.21, NA_real_)
```

Se elige la alternativa MX.

### Resultado

`0.16`.

## Para recordar

Evalúa primero las condiciones más específicas.
