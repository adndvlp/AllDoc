---
titulo: not_null
orden: 30
busqueda:
  - not_null
  - Exigir ID de cliente
plantilla: curso
---

## Explicación

Detecta filas en que una columna tiene NULL.

## Ejemplo [1] · Exigir ID de cliente

```yaml
models:
  - name: stg_customers
    columns:
      - name: customer_id
        data_tests: [not_null]
```

No valida que un texto no esté vacío.

### Resultado

Pasa; los cuatro IDs existen. Aplicado a country, falla por Diego.

## Para recordar

No valida que un texto no esté vacío.
