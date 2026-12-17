---
titulo: DISTINCT y VALUES
orden: 60
busqueda:
  - distinct
  - values
  - tabla virtual
plantilla: curso
---

## Explicación

Ambas devuelven valores únicos de una columna; VALUES puede añadir el miembro en blanco por integridad referencial en relaciones.

## Ejemplo [1] · Listar estados únicos

```dax
Estados = DISTINCT(Pedidos[Estado])
```

### Resultado

Tabla calculada con completed y cancelled, sin orden garantizado.

## Para recordar

Devuelven tablas, no un escalar.

## Nota

Nueva tabla; VALUES daría aquí los mismos estados.
