---
titulo: Higher-order functions y lambdas
orden: 70
busqueda:
  - transform
  - filter
  - aggregate
  - lambda
  - array
plantilla: curso
---

## Explicación

Las funciones de orden superior aplican una expresión lambda a elementos de colecciones, como transform y filter. Evitan explotar filas cuando no es necesario.

## Ejemplo [1] · Duplicar montos de un arreglo

```sql
SELECT transform(array(10,20,30),x -> x*2) AS valores;
```

### Resultado

[20,40,60].

## Para recordar

Una lambda sobre un array conserva la colección como valor.
