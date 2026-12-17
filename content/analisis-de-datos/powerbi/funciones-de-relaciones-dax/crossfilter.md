---
titulo: CROSSFILTER
orden: 40
busqueda:
  - crossfilter
  - both
  - none
plantilla: curso
---

## Explicación

Cambia temporalmente la dirección de filtro de una relación existente para una medida.

## Ejemplo [1] · Contar clientes de una categoría

```dax
Clientes compradores = CALCULATE(DISTINCTCOUNT(Clientes[ClienteID]), CROSSFILTER(Clientes[ClienteID], Pedidos[ClienteID], BOTH))
```

### Resultado

Con Muebles: 2 clientes, Ana y Marta.

## Para recordar

Evita activar bidireccionalidad global solo para un cálculo.
