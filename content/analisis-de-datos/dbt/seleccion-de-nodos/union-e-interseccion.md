---
titulo: Unión e intersección
orden: 50
busqueda:
  - Unión e intersección
  - Cruzar ruta y materialización
plantilla: curso
---

## Explicación

Un espacio combina selectores por unión; una coma exige ambas condiciones.

## Ejemplo [1] · Cruzar ruta y materialización

```bash
dbt ls --select 'path:models/marts,config.materialized:table'
```

Citar el argumento para preservar los espacios.

### Resultado

Los tres marts; con un espacio también seleccionaría tablas fuera de marts.

## Para recordar

Citar el argumento para preservar los espacios.
