---
titulo: where y store_failures
orden: 90
busqueda:
  - where y store_failures
  - Guardar un fallo de país
plantilla: curso
---

## Explicación

where limita las filas evaluadas; store_failures persiste los registros fallidos para inspección.

## Ejemplo [1] · Guardar un fallo de país

```yaml
models:
  - name: stg_customers
    columns:
      - name: country
        data_tests:
          - not_null:
              config:
                where: 'customer_id >= 1'
                store_failures: true
```

Los registros persistidos pueden contener datos sensibles; proteger el esquema de auditoría.

### Resultado

Una fila con customer_id=4 se registra en la relación de fallos; el test falla. Retirar el test deliberado al terminar.

## Para recordar

Los registros persistidos pueden contener datos sensibles; proteger el esquema de auditoría.
