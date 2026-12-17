---
titulo: SQL avanzado
orden: 10
busqueda:
  - SQL avanzado
  - SQL scripting
  - parameter markers
plantilla: curso
---

## Explicación

Databricks SQL incorpora extensiones para transformar datos, parametrizar consultas y ejecutar lógica procedural. Comprueba la disponibilidad por Runtime y warehouse.

## Ejemplo [1] · Construir un resultado parametrizable

```sql
SELECT :importe * 2 AS resultado;
```

### Resultado

Con importe numérico 10, resultado=20.

## Para recordar

La referencia indica qué entorno admite cada sentencia.

## Nota

Configura el parameter marker en un cliente compatible.
