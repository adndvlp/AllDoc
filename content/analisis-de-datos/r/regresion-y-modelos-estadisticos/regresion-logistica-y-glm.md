---
titulo: Regresión logística y GLM
orden: 40
busqueda:
  - glm
  - logística
  - odds
  - probabilidad
plantilla: curso
---

## Explicación

`glm(..., family = binomial())` ajusta una respuesta binaria mediante un enlace logit por defecto.

## Ejemplo [1] · Estimar una probabilidad base

```r probar
x <- data.frame(compra = c(0, 0, 0, 1))
m <- glm(compra ~ 1, data = x, family = binomial())
plogis(coef(m))
```

Sin predictores, el modelo estima la tasa observada.

### Resultado

`0.25` aproximadamente.

## Para recordar

Usa `type = "response"` para obtener probabilidades en el modelo binomial.
