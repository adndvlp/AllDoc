---
titulo: Groups y ownership
orden: 20
busqueda:
  - Groups y ownership
  - Asignar fct_orders a finanzas
plantilla: curso
---

## Explicación

Un group agrupa modelos bajo un equipo responsable.

## Ejemplo [1] · Asignar fct_orders a finanzas

```yaml
models:
  - name: fct_orders
    config:
      group: finance
```

Declarar el grupo antes de asignarlo a un modelo.

### Resultado

El manifest indica el grupo finance; requiere definirlo antes.

## Para recordar

Declarar el grupo antes de asignarlo a un modelo.
