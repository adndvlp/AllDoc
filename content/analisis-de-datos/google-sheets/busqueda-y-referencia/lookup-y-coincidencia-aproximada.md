---
titulo: LOOKUP y coincidencia aproximada
orden: 80
busqueda:
  - LOOKUP y coincidencia aproximada
  - clasificar monto por umbral
plantilla: curso
---

## Explicación

Encuentra el valor asociado al umbral inferior en un rango ordenado.

## Ejemplo [1] · Clasificar monto por umbral

```excel probar
=LOOKUP(350,{0;200;500},{"Bajo";"Medio";"Alto"})
```

### Resultado

Medio.

## Para recordar

Ordena los umbrales de menor a mayor.
