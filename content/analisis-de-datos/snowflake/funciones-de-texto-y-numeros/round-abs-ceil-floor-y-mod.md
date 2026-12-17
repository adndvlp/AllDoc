---
titulo: ROUND, ABS, CEIL, FLOOR y MOD
orden: 50
busqueda:
  - ROUND, ABS, CEIL, FLOOR y MOD
  - calcular indicadores
plantilla: curso
---

## Explicación

Redondean, obtienen magnitud, techo, piso y residuo.

## Ejemplo [1] · Calcular indicadores

```sql
SELECT ROUND(10/3,2), ABS(-5), CEIL(2.1), FLOOR(2.9), MOD(7,3);
```

### Resultado

3.33, 5, 3, 2, 1.

## Para recordar

ROUND cambia precisión, no equivale a truncar.
