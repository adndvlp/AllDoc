---
titulo: Constraints y quarantine tables
orden: 30
busqueda:
  - constraint
  - check
  - not null
  - quarantine
  - expectations
plantilla: curso
---

## Explicación

Las restricciones de tabla rechazan ciertas escrituras inválidas; una cuarentena conserva registros para investigación. Expectations permiten controlar calidad en pipelines.

## Ejemplo [1] · Separar un registro inválido

```sql
SELECT * FROM VALUES (1,100),(2,-5) AS x(id,amount) WHERE amount<0;
```

### Resultado

(2,-5); puede persistirse en una tabla de cuarentena de laboratorio.

## Para recordar

Las PK/FK informativas de Unity Catalog no sustituyen pruebas de unicidad.
