---
titulo: Unit tests y contratos
orden: 10
busqueda:
  - Unit tests y contratos
  - Ejecutar solo unit tests
plantilla: curso
---

## Explicación

Los unit tests verifican la lógica de modelos SQL con entradas pequeñas controladas; los contratos fijan la estructura de salida.

## Ejemplo [1] · Ejecutar solo unit tests

```bash
dbt test --select test_type:unit
```

Los data tests revisan datos reales; los unit tests comprueban casos de lógica.

### Resultado

Se ejecutan las pruebas unitarias declaradas, no los data tests.

## Para recordar

Los data tests revisan datos reales; los unit tests comprueban casos de lógica.
