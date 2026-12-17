---
titulo: zoo, xts y tsibble
orden: 40
busqueda:
  - zoo
  - xts
  - tsibble
  - serie irregular
plantilla: curso
---

## Explicación

Estos paquetes representan observaciones indexadas por tiempo; tsibble explicita índice y claves.

## Ejemplo [1] · Crear observaciones indexadas

```r probar
x <- zoo::zoo(c(100, 200), as.Date(c("2026-03-01", "2026-03-05")))
zoo::index(x)
```

El índice conserva el hueco de cuatro días.

### Resultado

Fechas 2026-03-01 y 2026-03-05.

## Para recordar

No asumas intervalos regulares si las fechas son irregulares.

## Nota

Requiere zoo; xts y tsibble son alternativas.
