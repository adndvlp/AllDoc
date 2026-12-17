---
titulo: OFFSET e INDIRECT
orden: 70
busqueda:
  - DESREF
  - INDIRECTO
  - rango dinámico
plantilla: curso
---

## Explicación

OFFSET construye una referencia desplazada; INDIRECT interpreta texto como referencia.

## Ejemplo [1] · Leer celda desplazada

```excel probar
=OFFSET(Sales!I2,1,0)
=INDIRECT("Sales!I3")
```

Ambas son volátiles; prefiere tablas o referencias directas cuando sea posible.

### Resultado

300 y 300.

## Para recordar

Ambas son volátiles; prefiere tablas o referencias directas cuando sea posible.
