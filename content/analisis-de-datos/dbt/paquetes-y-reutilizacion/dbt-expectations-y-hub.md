---
titulo: dbt-expectations y Hub
orden: 50
busqueda:
  - dbt-expectations y Hub
  - Ejemplo de test de rango tras instalar paquete compatible
plantilla: curso
---

## Explicación

Hub permite localizar paquetes; dbt-expectations aporta tests adicionales, sujeto a mantenimiento y compatibilidad.

## Ejemplo [1] · Ejemplo de test de rango tras instalar paquete compatible

```yaml
models:
  - name: stg_orders
    columns:
      - name: amount
        data_tests:
          - dbt_expectations.expect_column_values_to_be_between:
              arguments:
                min_value: 0
                max_value: 1000
```

Verificar versión y repositorio actual antes de instalar paquetes comunitarios.

### Resultado

Pasa con cinco importes entre 0 y 1000 si la versión del paquete admite este test y sintaxis.

## Para recordar

Verificar versión y repositorio actual antes de instalar paquetes comunitarios.
