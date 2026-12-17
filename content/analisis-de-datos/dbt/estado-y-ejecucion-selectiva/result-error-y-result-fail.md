---
titulo: result:error y result:fail
orden: 50
busqueda:
  - result:error y result:fail
  - Listar errores de ejecución anteriores
plantilla: curso
---

## Explicación

Seleccionan nodos según el estado de ejecución registrado en run_results.json de una invocación anterior.

## Ejemplo [1] · Listar errores de ejecución anteriores

```bash
mkdir -p failed_state
cp target/run_results.json failed_state/
dbt ls --state failed_state --select result:error
```

result:fail suele corresponder a tests; result:error a errores de ejecución.

### Resultado

Lista nodos en error del artefacto guardado; si no hubo errores, lista vacía.

## Para recordar

result:fail suele corresponder a tests; result:error a errores de ejecución.
