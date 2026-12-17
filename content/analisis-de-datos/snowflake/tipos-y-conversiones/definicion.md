---
titulo: Tipos y conversiones
orden: 10
busqueda:
  - Tipos y conversiones
  - Definición
  - declarar un importe
plantilla: curso
---

## Explicación

Los tipos definen cómo se almacenan e interpretan valores; convertir explícitamente evita ambigüedades.

## Ejemplo [1] · Declarar un importe

```sql
SELECT 12.34::NUMBER(10,2) AS PRICE, TYPEOF(TO_VARIANT(12.34)) AS T;
```

### Resultado

PRICE=12.34, T=DECIMAL.

## Para recordar

NUMBER con escala fija sirve para importes; FLOAT es aproximado.
