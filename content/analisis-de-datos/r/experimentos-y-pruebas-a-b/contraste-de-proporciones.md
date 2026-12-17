---
titulo: Contraste de proporciones
orden: 30
busqueda:
  - prop.test
  - test proporciones
  - conversión
plantilla: curso
---

## Explicación

`prop.test()` compara proporciones y devuelve estimación, intervalo y valor p.

## Ejemplo [1] · Comparar conversiones

```r probar
prop.test(c(20, 25), c(100, 100))$estimate
```

El contraste utiliza éxitos y totales de cada grupo.

### Resultado

Proporciones 0.20 y 0.25.

## Para recordar

Una diferencia observada no basta para concluir efecto.

## Nota

Requiere observaciones adecuadamente independientes; con datos agrupados usa un diseño compatible.
