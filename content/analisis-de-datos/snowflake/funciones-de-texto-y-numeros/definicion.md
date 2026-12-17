---
titulo: Funciones de texto y números
orden: 10
busqueda:
  - Funciones de texto y números
  - Definición
  - normalizar nombres
plantilla: curso
---

## Explicación

Las funciones escalares calculan un valor por fila, sin agrupar el resultado.

## Ejemplo [1] · Normalizar nombres

```sql
SELECT CUSTOMER_ID, UPPER(NAME) AS NAME FROM CUSTOMERS WHERE CUSTOMER_ID=1;
```

### Resultado

1, ANA.

## Para recordar

Una expresión escalar no reduce la cantidad de filas.
