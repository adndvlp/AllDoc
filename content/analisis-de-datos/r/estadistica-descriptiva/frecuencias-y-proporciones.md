---
titulo: Frecuencias y proporciones
orden: 50
busqueda:
  - frecuencia
  - tabla de contingencia
  - proporción
plantilla: curso
---

## Explicación

`table()` cuenta categorías y `prop.table()` convierte conteos en proporciones.

## Ejemplo [1] · Calcular distribución de estados

```r probar
round(prop.table(table(pedidos$estado)), 3)
```

Las proporciones suman aproximadamente uno.

### Resultado

cancelado=0.167; completado=0.833.

## Para recordar

Incluye NA explícitamente si debe pertenecer al denominador.
