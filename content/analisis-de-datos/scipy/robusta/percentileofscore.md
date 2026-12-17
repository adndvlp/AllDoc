---
titulo: Rango percentil
orden: 30
busqueda:
  - percentileofscore
  - rank
  - weak
  - strict
plantilla: curso
---

## Explicación

Indica qué porcentaje de observaciones queda por debajo o a la altura de un valor según el criterio elegido.

## Ejemplo [1] · Situar un pedido de 120

```python probar
print(stats.percentileofscore(ventas, 120, kind='weak'))
print(stats.percentileofscore(ventas, 120, kind='strict'))
```

Los empates explican la diferencia.

### Resultado

```text
60.0
20.0
```

## Para recordar

weak incluye los iguales; strict no.
