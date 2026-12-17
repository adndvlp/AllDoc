---
titulo: SPLIT y REGEXP
orden: 40
busqueda:
  - SPLIT y REGEXP
  - normalizar y separar texto
plantilla: curso
---

## Explicación

SPLIT devuelve un ARRAY; REGEXP_LIKE prueba una expresión regular y REGEXP_REPLACE transforma coincidencias.

## Ejemplo [1] · Normalizar y separar texto

```sql
SELECT SPLIT('A,B',','), REGEXP_LIKE('MX-12','MX-[0-9]+'), REGEXP_REPLACE('A123','[0-9]+','');
```

### Resultado

Array ["A","B"], TRUE, A.

## Para recordar

REGEXP_LIKE ancla implícitamente el patrón a ambos extremos.
