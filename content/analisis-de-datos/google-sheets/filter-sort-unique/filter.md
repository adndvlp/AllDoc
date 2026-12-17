---
titulo: FILTER
orden: 20
busqueda:
  - FILTER
  - mostrar ids de pedidos web completados
plantilla: curso
---

## Explicación

Devuelve filas o columnas que cumplen condiciones booleanas.

## Ejemplo [1] · Mostrar IDs de pedidos web completados

```excel probar
=FILTER(Ventas!A2:A9,Ventas!H2:H9="completed",Ventas!I2:I9="web")
```

### Resultado

101,103,106,107.

## Para recordar

Las condiciones deben tener dimensiones compatibles; sin coincidencias devuelve #N/A.
