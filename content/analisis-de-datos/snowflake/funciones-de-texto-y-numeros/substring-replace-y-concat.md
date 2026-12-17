---
titulo: SUBSTRING, REPLACE y CONCAT
orden: 30
busqueda:
  - SUBSTRING, REPLACE y CONCAT
  - construir un código
plantilla: curso
---

## Explicación

SUBSTRING extrae parte del texto, REPLACE sustituye apariciones y CONCAT une cadenas.

## Ejemplo [1] · Construir un código

```sql
SELECT CONCAT('MX','-',SUBSTRING('2026',3,2)), REPLACE('A-B','-','/');
```

### Resultado

MX-26, A/B.

## Para recordar

SUBSTRING usa posiciones desde 1; CONCAT devuelve NULL si un argumento es NULL.
