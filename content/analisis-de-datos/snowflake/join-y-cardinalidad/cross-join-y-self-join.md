---
titulo: CROSS JOIN y self join
orden: 60
busqueda:
  - CROSS JOIN y self join
  - contar parejas cliente-producto
plantilla: curso
---

## Explicación

CROSS JOIN combina cada fila con todas las de la otra fuente; self join une una tabla consigo misma mediante alias.

## Ejemplo [1] · Contar parejas cliente-producto

```sql
SELECT COUNT(*) FROM CUSTOMERS CROSS JOIN PRODUCTS;
```

### Resultado

24 pares.

## Para recordar

Controla el producto cartesiano antes de agregar.
