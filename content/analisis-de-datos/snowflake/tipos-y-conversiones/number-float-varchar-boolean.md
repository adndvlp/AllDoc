---
titulo: NUMBER, FLOAT, VARCHAR, BOOLEAN
orden: 20
busqueda:
  - NUMBER, FLOAT, VARCHAR, BOOLEAN
  - convertir cuatro valores
plantilla: curso
---

## Explicación

NUMBER representa números de precisión fija, FLOAT aproximados, VARCHAR texto y BOOLEAN valores lógicos.

## Ejemplo [1] · Convertir cuatro valores

```sql
SELECT CAST('12.50' AS NUMBER(8,2)), CAST('1.5' AS FLOAT), CAST(7 AS VARCHAR), CAST('true' AS BOOLEAN);
```

### Resultado

12.50, 1.5, texto 7, TRUE.

## Para recordar

No almacenes cantidades como texto si vas a calcular.
