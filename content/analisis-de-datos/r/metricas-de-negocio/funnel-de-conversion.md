---
titulo: Funnel de conversión
orden: 50
busqueda:
  - funnel
  - conversión
  - embudo
plantilla: curso
---

## Explicación

Un funnel mide el paso entre etapas ordenadas y exige una regla para identificar usuarios que completaron cada paso.

## Ejemplo [1] · Calcular conversión entre etapas anidadas

```r probar
etapas <- tibble::tibble(etapa = c("visita", "carrito", "compra"), usuarios = c(100, 40, 20))
etapas |> mutate(conversion_paso = usuarios / lag(usuarios))
```

Se supone que los usuarios de cada etapa pertenecen a la anterior.

### Resultado

NA, 0.4, 0.5; conversión total 20% respecto a visita.

## Para recordar

Cuenta usuarios elegibles, no eventos duplicados.
