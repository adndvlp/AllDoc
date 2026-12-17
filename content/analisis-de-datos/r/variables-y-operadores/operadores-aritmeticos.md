---
titulo: Operadores aritméticos
orden: 30
busqueda:
  - aritmética
  - módulo
  - división entera
plantilla: curso
---

## Explicación

`+`, `-`, `*`, `/`, `^`, `%%` y `%/%` calculan suma, resta, producto, división, potencia, resto y cociente entero.

## Ejemplo [1] · Calcular cajas completas y sobrantes

```r probar
c(cajas = 17 %/% 5, sobrantes = 17 %% 5)
```

`%/%` y `%%` separan cociente y resto.

### Resultado

`c(cajas = 3, sobrantes = 2)`.

## Para recordar

Usa paréntesis para expresar prioridad.
