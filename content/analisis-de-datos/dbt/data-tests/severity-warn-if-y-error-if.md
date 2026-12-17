---
titulo: Severity, warn_if y error_if
orden: 80
busqueda:
  - Severity, warn_if y error_if
  - Advertir por países faltantes
plantilla: curso
---

## Explicación

Controlan cuándo el número de fallos produce warning o error.

## Ejemplo [1] · Advertir por países faltantes

```yaml
models:
  - name: stg_customers
    columns:
      - name: country
        data_tests:
          - not_null:
              config:
                severity: warn
                warn_if: '>0'
```

Una advertencia no siempre bloquea recursos descendientes; --warn-error puede cambiarlo.

### Resultado

Una fila de fallo, estado WARN en condiciones normales.

## Para recordar

Una advertencia no siempre bloquea recursos descendientes; --warn-error puede cambiarlo.
