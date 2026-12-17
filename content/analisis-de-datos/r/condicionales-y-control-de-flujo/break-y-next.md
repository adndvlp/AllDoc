---
titulo: break y next
orden: 50
busqueda:
  - salir bucle
  - continuar
plantilla: curso
---

## Explicación

`break` termina un bucle; `next` salta a la siguiente iteración.

## Ejemplo [1] · Ignorar un importe inválido

```r probar
total <- 0
for (x in c(10, -1, 20)) {
  if (x < 0) next
  total <- total + x
}
total
```

Se omite el negativo.

### Resultado

`30`.

## Para recordar

`next` no termina todo el ciclo.
