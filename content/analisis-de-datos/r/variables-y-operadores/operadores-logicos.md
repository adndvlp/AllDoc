---
titulo: Operadores lógicos
orden: 50
busqueda:
  - AND OR NOT
  - condiciones múltiples
plantilla: curso
---

## Explicación

`&`, `|` y `!` combinan o niegan condiciones elemento a elemento; `&&` y `||` evalúan condiciones escalares con cortocircuito.

## Ejemplo [1] · Evaluar un rango

```r probar
x <- c(50, 100, 200)
x >= 100 & x <= 150
```

Las dos condiciones deben cumplirse.

### Resultado

`c(FALSE, TRUE, FALSE)`.

## Para recordar

Para filtrar vectores usa `&` y `|`; para condiciones escalares, `&&` y `||`.
