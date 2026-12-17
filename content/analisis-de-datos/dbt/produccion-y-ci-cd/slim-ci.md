---
titulo: Slim CI
orden: 40
busqueda:
  - Slim CI
  - Validar una rama con estado previo
plantilla: curso
---

## Explicación

Construye modelos modificados y los dependientes, resolviendo padres no construidos mediante un estado conocido.

## Ejemplo [1] · Validar una rama con estado previo

```bash
dbt deps
dbt build --target ci --select state:modified+ --state state --defer
```

El manifest de comparación debe corresponder a producción y conservarse fuera de target.

### Resultado

Se construyen cambios y descendientes en CI; errores deben impedir el merge en el flujo automatizado.

## Para recordar

El manifest de comparación debe corresponder a producción y conservarse fuera de target.
