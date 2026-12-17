---
titulo: ALLSELECTED
orden: 40
busqueda:
  - allselected
  - visual total
plantilla: curso
---

## Explicación

Recupera el contexto de selección externa y permite calcular totales visuales preservando filtros externos relevantes.

## Ejemplo [1] · Calcular participación entre clientes seleccionados

```dax
% seleccionado = DIVIDE([Ventas], CALCULATE([Ventas], ALLSELECTED(Clientes[Nombre])))
```

### Resultado

En tabla por nombre y segmentador que selecciona Ana y Marta: Ana 63.41%, Marta 36.59%.

## Para recordar

No es idéntico a ALL; depende del contexto de consulta.
